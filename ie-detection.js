function IEWarning() {
    var paragraph = document.querySelector("#ie-warning p");

    paragraph.textContent = [
        "Si vous avez ce message, c'est parce que vous utilisez Internet Explorer.",
        "On l'a vu en cours, Internet Explorer est un navigateur web désuet, il faut à tout prix l'éviter.",
        "Même Microsoft, développeur du logiciel, déconseille son utilisation. Il ne doit plus être utilisé.",
        "Vous devez ouvrir ce fichier un autre navigateur (tout comme tous les fichiers HTML contenus dans les ressources).",
        "",
        'Vous pouvez également définir un autre navigateur par défaut, il suffit de faire un clic droit sur un fichier html > sélectionner "Propriétés" (tout en bas) > Modifier > Choisir un autre navigateur web',
        "Ainsi vos fichiers HTML s'ouvriront dans un autre navigateur par défaut",
        "",
        "VOUS NE DEVEZ PAS UTILISER INTERNET EXPLORER.",
    ].join("\n");
    paragraph.style.whiteSpace = "pre-line";
    document.querySelector("#ie-warning h2").textContent =
        "Attention, vous utilisez Internet Explorer !";
    document.querySelector("#ie-warning h2").style.marginBottom = "16px";
}

function archiveWarning() {
    var paragraph = document.querySelector("#ie-warning p");

    paragraph.textContent = [
        "Si vous avez ce message, c'est parce que vous n'avez pas désarchivé votre archive.",
        'En travaillant depuis l\'archive (le fichier .zip), vos documents sont "perdus" dans le cache de Windows, ce qui rend compliqué la création de liens entre les fichiers.',
        "Pour pallier à ce problème, il vous suffit de faire un clic droit sur l'archive dans l'Explorateur de fichiers. Puis sélectionnez l'option \"Extraire ici\" et ouvrez le fichier HTML dans le dossier qui vient d'être crée dans votre navigateur web (pas Internet Explorer)",
        "",
        'Vous pouvez également définir un autre navigateur par défaut, il suffit de faire un clic droit sur un fichier html > sélectionner "Propriétés" (tout en bas) > Modifier > Choisir un autre navigateur web',
        "Ainsi vos fichiers HTML s'ouvriront dans un autre navigateur par défaut",
    ].join("\n");
    paragraph.style.whiteSpace = "pre-line";

    document.querySelector("#ie-warning h2").textContent =
        "Attention, vous n'avez pas désarchivé la ressource,";
    document.querySelector("#ie-warning h2").style.marginBottom = "16px";
}

function clearPage() {
    var body = document.body;

    var elementToKeep = document.getElementById("ie-warning");
    elementToKeep.style.display = "block";

    for (var i = body.childNodes.length - 1; i >= 0; i--) {
        var node = body.childNodes[i];

        if (
            node !== elementToKeep &&
            !(node.nodeType === 1 && node.tagName.toLowerCase() === "script")
        ) {
            body.removeChild(node);
        }
    }
}

document.addEventListener("DOMContentLoaded", function () {
    var isIE = !!document.documentMode;
    var url = window.location.href.toLowerCase();

    var isInsideZip = url.indexOf("/Temp/".toLowerCase()) >= 0;

    if (!isInsideZip && !isIE) {
        return;
    }

    if (isIE) {
        IEWarning();
        clearPage();
    } else if (isInsideZip) {
        archiveWarning();
        clearPage();
    }
});
