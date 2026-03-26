// Инициализация иконок
lucide.createIcons();

function updatePreview() {
    const code = document.getElementById('html-input').value;
    const previewFrame = document.getElementById('preview-window');
    const previewDocument = previewFrame.contentDocument || previewFrame.contentWindow.document;

    previewDocument.open();
    previewDocument.write(code);
    previewDocument.close();
}

function downloadFile() {
    const code = document.getElementById('html-input').value;
    const blob = new Blob([code], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'codebreaker-doc.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

// Запускаем предпросмотр при загрузке страницы
window.onload = updatePreview;
