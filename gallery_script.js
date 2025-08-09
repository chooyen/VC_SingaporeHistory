import { galleryImages } from './data.js';

document.addEventListener('DOMContentLoaded', () => {
    const galleryContainer = document.getElementById('gallery-container');

    if (galleryContainer) {
        galleryImages.forEach(image => {
            const item = document.createElement('div');
            item.className = 'gallery-item';

            const img = document.createElement('img');
            img.src = image.src;
            img.alt = image.caption;
            
            const captionDiv = document.createElement('div');
            captionDiv.className = 'gallery-item-caption';
            
            const captionText = document.createElement('p');
            captionText.textContent = image.caption;
            
            const eraTag = document.createElement('p');
            eraTag.className = 'font-bold text-sg-red mt-2 text-xs';
            eraTag.textContent = image.era;
            
            captionDiv.appendChild(captionText);
            captionDiv.appendChild(eraTag);
            
            item.appendChild(img);
            item.appendChild(captionDiv);
            
            galleryContainer.appendChild(item);
        });
    }
});
