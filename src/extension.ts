import * as vscode from "vscode";
import * as jsonata from "jsonata";

export function activate(context: vscode.ExtensionContext) {
  const diagnosticCollection =
    vscode.languages.createDiagnosticCollection("jsonata");
  context.subscriptions.push(diagnosticCollection);

  // Validate on open
  if (vscode.window.activeTextEditor) {
    validateDocument(
      vscode.window.activeTextEditor.document,
      diagnosticCollection
    );
  }

  // Validate on change
  context.subscriptions.push(
    vscode.workspace.onDidChangeTextDocument((e) => {
      if (e.document.languageId === "jsonata") {
        validateDocument(e.document, diagnosticCollection);
      }
    })
  );

  // Validate on open
  context.subscriptions.push(
    vscode.workspace.onDidOpenTextDocument((doc) => {
      if (doc.languageId === "jsonata") {
        validateDocument(doc, diagnosticCollection);
      }
    })
  );

  // Clear diagnostics on close
  context.subscriptions.push(
    vscode.workspace.onDidCloseTextDocument((doc) => {
      diagnosticCollection.delete(doc.uri);
    })
  );

  console.log("JSONata extension activated with error detection");
}

function validateDocument(
  document: vscode.TextDocument,
  diagnosticCollection: vscode.DiagnosticCollection
) {
  const text = document.getText();
  const diagnostics: vscode.Diagnostic[] = [];

  try {
    // Try to compile the JSONata expression
    jsonata(text);
    // If successful, clear any previous diagnostics
    diagnosticCollection.set(document.uri, []);
  } catch (error: any) {
    // Parse the error and create a diagnostic
    const diagnostic = createDiagnostic(error, document);
    if (diagnostic) {
      diagnostics.push(diagnostic);
    }
    diagnosticCollection.set(document.uri, diagnostics);
  }
}

function createDiagnostic(
  error: any,
  document: vscode.TextDocument
): vscode.Diagnostic | null {
  let line = 0;
  let column = 0;
  let message = error.message || "JSONata syntax error";

  // JSONata errors have position and token information
  if (error.position !== undefined) {
    const position = findLineAndColumn(document.getText(), error.position);
    line = position.line;
    column = position.column;
  }

  // Extract the error token if available
  if (error.token) {
    message = `${message} (at token: '${error.token}')`;
  }

  // Create range for the error
  const range = new vscode.Range(
    new vscode.Position(line, column),
    new vscode.Position(line, column + (error.token?.length || 1))
  );

  const diagnostic = new vscode.Diagnostic(
    range,
    message,
    vscode.DiagnosticSeverity.Error
  );

  diagnostic.source = "jsonata";
  return diagnostic;
}

function findLineAndColumn(
  text: string,
  position: number
): { line: number; column: number } {
  const lines = text.substring(0, position).split("\n");
  return {
    line: lines.length - 1,
    column: lines[lines.length - 1].length,
  };
}

export function deactivate() {}
