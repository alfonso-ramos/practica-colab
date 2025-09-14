// Lista de colaboradores (se actualizará dinámicamente)
let collaborators = [
    { 
        name: 'Ejemplo', 
        file: 'ejemplo.html',
        challengesCompleted: 3
    }
];

// Elementos del DOM
let collaboratorsGrid;

// Inicialización cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    collaboratorsGrid = document.querySelector('.collaborators-grid');
    
    if (collaboratorsGrid) {
        // Cargar la lista de colaboradores
        loadCollaborators();
    }
    
    // Agregar funcionalidad al botón de búsqueda si existe
    const searchInput = document.getElementById('search-collaborators');
    if (searchInput) {
        searchInput.addEventListener('input', filterCollaborators);
    }
});

// Cargar la lista de colaboradores
async function loadCollaborators() {
    try {
        // En un entorno real, aquí harías una petición al servidor
        // para obtener la lista de archivos en la carpeta collaborators
        // Por ahora usamos la lista estática
        
        // Ordenar colaboradores por nombre
        collaborators.sort((a, b) => a.name.localeCompare(b.name));
        
        // Mostrar los colaboradores
        renderCollaborators(collaborators);
        
    } catch (error) {
        console.error('Error al cargar los colaboradores:', error);
        collaboratorsGrid.innerHTML = `
            <div class="error-message">
                <p>No se pudieron cargar los colaboradores. Por favor, inténtalo de nuevo más tarde.</p>
            </div>
        `;
    }
}

// Renderizar la lista de colaboradores
function renderCollaborators(collaboratorsToRender) {
    if (!collaboratorsToRender || collaboratorsToRender.length === 0) {
        collaboratorsGrid.innerHTML = `
            <div class="no-collaborators">
                <p>¡Aún no hay colaboradores! Sé el primero en crear tu página.</p>
                <a href="challenges/estilos.html" class="btn primary">
                    <i class="fas fa-plus"></i> Crear mi página
                </a>
            </div>
        `;
        return;
    }

    collaboratorsGrid.innerHTML = collaboratorsToRender.map(collaborator => `
        <div class="collaborator-card">
            <div class="collaborator-avatar">
                ${collaborator.name.charAt(0).toUpperCase()}
            </div>
            <h3>${collaborator.name}</h3>
            <div class="collaborator-stats">
                <span class="challenges-count">
                    <i class="fas fa-tasks"></i> 
                    ${collaborator.challengesCompleted} retos
                </span>
            </div>
            <a href="collaborators/${collaborator.file}" class="btn small">
                Ver página <i class="fas fa-arrow-right"></i>
            </a>
        </div>
    `).join('');
}

// Filtrar colaboradores por búsqueda
function filterCollaborators(event) {
    const searchTerm = event.target.value.toLowerCase();
    const filtered = collaborators.filter(collaborator => 
        collaborator.name.toLowerCase().includes(searchTerm)
    );
    renderCollaborators(filtered);
}

// Función para agregar un nuevo colaborador (usada después de que se cree una nueva página)
function addNewCollaborator(name, fileName) {
    // Verificar si el colaborador ya existe
    const exists = collaborators.some(c => c.name.toLowerCase() === name.toLowerCase());
    
    if (!exists) {
        collaborators.push({
            name: name,
            file: fileName,
            challengesCompleted: 1
        });
        
        // Guardar en localStorage (como solución temporal)
        localStorage.setItem('collaborators', JSON.stringify(collaborators));
        
        // Actualizar la UI
        if (collaboratorsGrid) {
            renderCollaborators(collaborators);
        }
        
        return true;
    }
    
    return false;
}

// Cargar colaboradores guardados en localStorage al iniciar
const savedCollaborators = localStorage.getItem('collaborators');
if (savedCollaborators) {
    try {
        const parsed = JSON.parse(savedCollaborators);
        collaborators = [...new Set([...collaborators, ...parsed])];
    } catch (e) {
        console.error('Error al cargar colaboradores guardados:', e);
    }
}

// Exportar para uso en otras páginas
window.CollaboratorsManager = {
    addNewCollaborator,
    collaborators
};
