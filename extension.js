const vscode = require('vscode');

function activate(context) {
    const commands = {
        camelCase: words => words[0] + words.slice(1).map(word => capitalize(word)).join(''),
        pascalCase: words => words.map(word => capitalize(word)).join(''),
        snakeCase: words => words.join('_'),
        upperSnakeCase: words => words.join('_').toUpperCase(),
        kebabCase: words => words.join('-'),
        lowerCase: words => words.join(''),
        upperCase: words => words.join('').toUpperCase()
    };

    function capitalize(word) {
        return word.charAt(0).toUpperCase() + word.slice(1);
    }

    function splitWords(text) {
        return text
            .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
            .replace(/([A-Z])([A-Z][a-z])/g, '$1 $2')
            .split(/[^a-zA-Z0-9]+/)
            .filter(word => word.length > 0)
            .map(word => word.toLowerCase());
    }

    for (const [format, convert] of Object.entries(commands)) {
        const command = vscode.commands.registerTextEditorCommand(
            `caseConverter.${format}`,
            (editor, edit) => {
                const selection = editor.selection;
                const text = editor.document.getText(selection);

                if (!text) {
                    vscode.window.showInformationMessage('Сначала выделите текст.');
                    return;
                }

                const words = splitWords(text);
                const result = convert(words);

                edit.replace(selection, result);
            }
        );

        context.subscriptions.push(command);
    }
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};