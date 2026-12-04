import { portfolioData } from '../models/portfolioData';

export const usePortfolio = () => ({
  data: portfolioData,
  getProjects: () => portfolioData.professionalProjects,
  getProjectById: id => portfolioData.professionalProjects.find(project => project.id === Number(id)),
  getCPProfiles: () => portfolioData.competitiveProgramming,
  getAllArchives: () => portfolioData.archives,
});
