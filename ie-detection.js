var isIE = !!document.documentMode;

if (isIE) {
    document.addEventListener("DOMContentLoaded", function () {
        var body = document.body;
        var elementToKeep = document.getElementById("ie-warning");
        var paragraph = document.querySelector("#ie-warning p");

        elementToKeep.style.display = "block";

        paragraph.textContent = [
            "Si vous avez ce message, c'est parce que vous utilisez Internet Explorer.",
            "On l'a vu en cours, Internet Explorer est un navigateur web désuet, il faut à tout prix l'éviter.",
            "Même Microsoft, développeur du logiciel, déconseille son utilisation. Il ne doit plus être utilisé.",
            "Désarchivez la ressource (clic droit > Extraire ici dans l'explorateur de Windows) et ouvrez ce fichier un autre navigateur (tout comme tous les fichiers HTML contenus dans les ressources).",
            "",
            'Vous pouvez également définir un autre navigateur par défaut, il suffit de faire un clic droit sur un fichier html > sélectionner "Propriétés" (tout en bas) > Modifier > Choisir un autre navigateur web',
            "Ainsi vos fichiers HTML s'ouvriront dans un autre navigateur",
            "",
            "VOUS NE DEVEZ PAS UTILISER INTERNET EXPLORER.",
        ].join("\n");
        paragraph.style.whiteSpace = "pre-line";
        document.querySelector("#ie-warning h2").style.marginBottom = "16px";

        for (var i = body.childNodes.length - 1; i >= 0; i--) {
            var node = body.childNodes[i];

            if (
                node !== elementToKeep &&
                !(
                    node.nodeType === 1 &&
                    node.tagName.toLowerCase() === "script"
                )
            ) {
                body.removeChild(node);
            }
        }
    });
}
