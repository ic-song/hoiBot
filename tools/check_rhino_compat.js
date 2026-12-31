// Development PC only. Compile the legacy scripts without running their top-level code.
var rhino = Packages.org.mozilla.javascript;
var context = rhino.Context.getCurrentContext();
var root = String(arguments[0]);
var helpers = ["formatTwoDigits", "formatDateTime", "toUtf8Bytes", "numberWithCommas"];

// Report the actual source file and offending line without printing game data.
function fail(file, node, reason) {
    throw new Error(file + (node ? ":" + node.getLineno() : "") + " - " + reason);
}

// Inspect executable syntax and extract only the small helpers used by the checks.
function inspectScript(file) {
    var source = String(readFile(root + "/" + file, "UTF-8"));
    context.compileString(source, file, 1, null);
    var env = new rhino.CompilerEnvirons();
    env.initFromContext(context);
    var tree = new rhino.Parser(env).parse(source, file, 1);
    var functions = {}, token = rhino.Token;
    tree.visit(new rhino.ast.NodeVisitor({
        visit: function (node) {
            var type = node.getType();
            if (type === token.STRING && /^[a-zA-Z_$][\w$]*\((java\.|android\.)/.test(String(node.getValue()))) {
                fail(file, node, "Java overload selector is not portable across Rhino wrappers");
            }
            if (type === token.CALL) {
                var target = node.getTarget();
                var property = target.getType() === token.GETPROP;
                if (property || (target.getType() === token.GETELEM && target.getElement().getType() === token.STRING)) {
                    var key = property ? String(target.getProperty().getIdentifier()) : String(target.getElement().getValue());
                    if (/^(padStart|padEnd|replaceAll|matchAll|toSorted|flatMap)$/.test(key) ||
                        (/^(values|entries|fromEntries|assign)$/.test(key) && String(target.getTarget().toSource()) === "Object")) {
                        fail(file, node, "Use a legacy-compatible alternative to " + key);
                    }
                    if (key === "getBytes" && node.getArguments().isEmpty()) fail(file, node, "Specify UTF-8");
                    if (key === "replace" && /\.toString\(\)$/.test(String(target.getTarget().toSource()))) {
                        fail(file, node, "Convert the toString result with String(...) before replace");
                    }
                }
            }
            if (type === token.FUNCTION && node.getParent() === tree) {
                var name = String(node.getName());
                if (helpers.indexOf(name) >= 0 || name === "parseJsonContent" || name === "readRecoveryJsonText") {
                    functions[name] = String(node.toSource());
                }
            }
            return true;
        }
    }));
    return functions;
}

// Exercise both forms of Java string results without loading bot data or starting timers.
function checkMode(file, functions, wrapped) {
    context.getWrapFactory().setJavaPrimitiveWrap(wrapped);
    var scope = context.initStandardObjects();
    var names = file === "main.js" ? helpers.concat(["parseJsonContent", "readRecoveryJsonText"]) : helpers;
    names.forEach(function (name) {
        if (!functions[name]) fail(file, null, "Missing helper " + name);
        scope[name] = context.compileFunction(scope, functions[name], file + "/" + name, 1, null);
    });
    var suffix = " (JavaPrimitiveWrap=" + wrapped + ")";
    var amount = new java.lang.String("x1234567").substring(1);
    if (typeof amount !== (wrapped ? "object" : "string") || scope.numberWithCommas(amount) !== "1,234,567") {
        fail(file, null, "Java string formatting" + suffix);
    }
    if (scope.formatTwoDigits(0) !== "00" || scope.formatTwoDigits(123) !== "123" ||
        scope.formatDateTime(Number(new Date(2026, 0, 2, 3, 4))) !== "2026-01-02 03:04") {
        fail(file, null, "Date formatting" + suffix);
    }
    var text = JSON.stringify({ value: '한글 🎁 " \\ \n' });
    if (String(new java.lang.String(scope.toUtf8Bytes(text), "UTF-8")) !== text) fail(file, null, "UTF-8 round trip" + suffix);
    if (file === "main.js") {
        scope.FileStream = { read: function () { return new java.lang.String("x" + text).substring(1); } };
        text = "\uFEFF " + text + "\n";
        var raw = scope.readRecoveryJsonText("sample");
        if (raw !== text || JSON.stringify(scope.parseJsonContent(raw, "sample")) !== text.slice(2, -1)) fail(file, null, "Recovery text" + suffix);
        scope.FileStream.read = function () { return null; };
        var rejected = false;
        try { scope.readRecoveryJsonText("sample"); } catch (missing) { rejected = true; }
        if (!rejected) fail(file, null, "Missing recovery text" + suffix);
    }
    print("[OK] " + file + suffix);
}

var originalWrap = context.getWrapFactory().isJavaPrimitiveWrap();
try {
    ["main.js", "Info.js", "notice.js"].forEach(function (file) {
        var functions = inspectScript(file);
        if (file === "notice.js") print("[OK] " + file + " syntax and calls");
        else {
            checkMode(file, functions, true);
            checkMode(file, functions, false);
        }
    });
} finally {
    context.getWrapFactory().setJavaPrimitiveWrap(originalWrap);
}
