import Project from './project.js';

const Storage = (() => {
    const STORAGE_KEY = 'todoAppData';

    const saveProjects = (projects) => {
        try {
            const projectsData = projects.map(project => project.toJSON());
            localStorage.setItem(STORAGE_KEY, JSON.stringify(projectsData));
        } catch (error) {
            console.error('Error saving to localStorage:', error);
        }
    };

    const loadProjects = () => {
        try {
            const data = localStorage.getItem(STORAGE_KEY);
            if (!data) {
                return null;
            }
            const projectsData = JSON.parse(data);
            return projectsData.map(projectData => Project.fromJSON(projectData));
        } catch (error) {
            console.error('Error loading from localStorage:', error);
            return null;
        }
    };

    const saveCurrentProjectId = (projectId) => {
        try {
            localStorage.setItem('currentProjectId', projectId);
        } catch (error) {
            console.error('Error saving current project:', error);
        }
    };

    const loadCurrentProjectId = () => {
        try {
            return localStorage.getItem('currentProjectId');
        } catch (error) {
            console.error('Error loading current project:', error);
            return null;
        }
    };

    return {
        saveProjects,
        loadProjects,
        saveCurrentProjectId,
        loadCurrentProjectId
    };
})();

export default Storage;
