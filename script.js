class PageEditor {
    constructor() {
        this.init();
    }

    init() {
        this.editorPanel = document.getElementById('editorPanel');
        this.overlay = document.getElementById('editorOverlay');
        this.openBtn = document.getElementById('openEditor');
        this.closeBtn = document.getElementById('toggleEditor');
        this.saveBtn = document.getElementById('saveChanges');

        this.mainPhotoInput = document.getElementById('mainPhoto');
        this.mainNameInput = document.getElementById('mainName');
        this.mainPhotoImg = document.getElementById('mainPhotoImg');
        this.mainNameOverlay = document.getElementById('mainNameOverlay');

        this.photoInputs = document.querySelectorAll('.photo-input');
        this.nameInputs = document.querySelectorAll('.photo-name');

        this.bindEvents();
        this.loadSavedData();
    }

    bindEvents() {
        // Editor toggle
        this.openBtn.addEventListener('click', () => this.toggleEditor(true));
        this.closeBtn.addEventListener('click', () => this.toggleEditor(false));
        this.overlay.addEventListener('click', () => this.toggleEditor(false));
        this.saveBtn.addEventListener('click', () => this.saveChanges());

        // Main photo
        this.mainPhotoInput.addEventListener('change', (e) => this.handleImageUpload(e, this.mainPhotoImg));
        this.mainNameInput.addEventListener('input', (e) => {
            this.mainNameOverlay.textContent = e.target.value || 'TU NOMBRE';
        });

        // Additional photos
        this.photoInputs.forEach((input, index) => {
            input.addEventListener('change', (e) => this.handleImageUpload(e, document.getElementById(`photo${index + 1}`)));
        });

        this.nameInputs.forEach((input, index) => {
            input.addEventListener('input', (e) => {
                document.getElementById(`name${index + 1}`).textContent = e.target.value || `NOMBRE ${index + 1}`;
            });
        });
    }

    toggleEditor(show) {
        if (show) {
            this.editorPanel.classList.add('active');
            this.overlay.classList.add('active');
        } else {
            this.editorPanel.classList.remove('active');
            this.overlay.classList.remove('active');
        }
    }

    handleImageUpload(event, imgElement) {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imgElement.src = e.target.result;
            };
            reader.readAsDataURL(file);
        }
    }

    saveChanges() {
        const data = {
            mainPhoto: this.mainPhotoImg.src,
            mainName: this.mainNameOverlay.textContent,
            photos: [],
            names: []
        };

        // Guardar fotos y nombres adicionales
        this.photoInputs.forEach((input, index) => {
            const img = document.getElementById(`photo${index + 1}`);
            const name = document.getElementById(`name${index + 1}`).textContent;
            data.photos.push(img.src);
            data.names.push(name);
        });

        localStorage.setItem('pageData', JSON.stringify(data));
        this.showNotification('¡Cambios guardados!');
        this.toggleEditor(false);
    }

    loadSavedData() {
        const saved = localStorage.getItem('pageData');
        if (saved) {
            const data = JSON.parse(saved);
            
            if (data.mainPhoto) this.mainPhotoImg.src = data.mainPhoto;
            if (data.mainName) this.mainNameOverlay.textContent = data.mainName;
            
            data.photos?.forEach((src, index) => {
                const img = document.getElementById(`photo${index + 1}`);
                if (img && src) img.src = src;
            });
            
            data.names?.forEach((name, index) => {
                const nameEl = document.getElementById(`name${index + 1}`);
                if (nameEl && name) nameEl.textContent = name;
            });
        }
    }

    showNotification(message) {
        const notification = document.createElement('div');
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed; top: 20px; right: 20px; 
            background: #4CAF50; color: white; padding: 15px 20px;
            border-radius: 10px; z-index: 1001; font-weight: 600;
            animation: slideIn 0.3s ease;
        `;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.remove();
        }, 3000);
    }
}

// Inicializar editor
document.addEventListener('DOMContentLoaded', () => {
    new PageEditor();
});