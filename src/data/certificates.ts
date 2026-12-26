export interface Certificate {
  id: string;
  slug: string;
  title: string;
  issuer: string;
  category?: string;
  verificationUrl?: string;
  pdfUrl: string;
  previewUrl: string;
  featured: boolean;
}

const microsoftLearnUrl = (achievementId: string) =>
  `https://learn.microsoft.com/en-gb/users/deepaksharma-8132/achievements/print/${achievementId}`;

const learningAchievement = (
  slug: string,
  title: string,
  achievementId: string,
  featured = false,
): Certificate => ({
  id: slug,
  slug,
  title,
  issuer: "Microsoft Learn",
  category: "Learning achievement",
  verificationUrl: microsoftLearnUrl(achievementId),
  pdfUrl: `/certificates/pdf/${slug}.pdf`,
  previewUrl: `/certificates/previews/${slug}.webp`,
  featured,
});

/** Source: the 26 Microsoft Learn completion PDFs in the local certificate folder. */
export const certificates: Certificate[] = [
  learningAchievement("build-agent-driven-workflows-using-microsoft-foundry", "Build agent-driven workflows using Microsoft Foundry", "32yqlxmh", true),
  learningAchievement("code-scanning-with-github-codeql", "Code scanning with GitHub CodeQL", "fp2b8zmx"),
  learningAchievement("code-with-github-codespaces", "Code with GitHub Codespaces", "32yq6mbh"),
  learningAchievement("create-a-multimodal-analysis-solution-with-azure-content-understanding", "Create a multimodal analysis solution with Azure Content Understanding", "fp2buelx", true),
  learningAchievement("describe-pipelines-and-concurrency", "Describe pipelines and concurrency", "fp2b8c3x"),
  learningAchievement("design-a-container-build-strategy", "Design a container build strategy", "kul8p6db"),
  learningAchievement("design-and-implement-a-pipeline-strategy", "Design and implement a pipeline strategy", "hvre9cu8"),
  learningAchievement("develop-your-first-agent-with-microsoft-foundry", "Develop your first agent with Microsoft Foundry", "e6tuadvp", true),
  learningAchievement("explore-azure-pipelines", "Explore Azure Pipelines", "wq74uw6n"),
  learningAchievement("github-administration-for-github-advanced-security", "GitHub administration for GitHub Advanced Security", "97fvls7u"),
  learningAchievement("integrate-with-azure-pipelines", "Integrate with Azure Pipelines", "7jp5ya7z"),
  learningAchievement("introduction-to-ai-concepts", "Introduction to AI concepts", "wq746wun"),
  learningAchievement("introduction-to-ai-speech-concepts", "Introduction to AI speech concepts", "wq74cgjn"),
  learningAchievement("introduction-to-ai-powered-information-extraction-concepts", "Introduction to AI-powered information extraction concepts", "can2swa9"),
  learningAchievement("introduction-to-computer-vision-concepts", "Introduction to computer vision concepts", "32yql3rh"),
  learningAchievement("introduction-to-devops", "Introduction to DevOps", "adesxt87"),
  learningAchievement("introduction-to-generative-ai-and-agents", "Introduction to generative AI and agents", "nezkcgmf"),
  learningAchievement("introduction-to-github-actions", "Introduction to GitHub Actions", "97fvldyu"),
  learningAchievement("introduction-to-github", "Introduction to GitHub", "j8cf49ft"),
  learningAchievement("introduction-to-natural-language-processing-concepts", "Introduction to natural language processing concepts", "qgj9awbe"),
  learningAchievement("introduction-to-retrieval-augmented-generation-concepts", "Introduction to retrieval-augmented generation concepts", "fp2b3pjx"),
  learningAchievement("learn-continuous-integration-with-github-actions", "Learn continuous integration with GitHub Actions", "j8cfbg3t"),
  learningAchievement("manage-azure-pipeline-agents-and-pools", "Manage Azure Pipeline agents and pools", "nezkh5ef"),
  learningAchievement("manage-your-work-with-github-projects", "Manage your work with GitHub Projects", "wq74utdn"),
  learningAchievement("plan-agile-with-github-projects-and-azure-boards", "Plan Agile with GitHub Projects and Azure Boards", "can25g39"),
  learningAchievement("work-smarter-with-ai", "Work smarter with AI", "zt4lnqr2"),
];

export const featuredCertificates = certificates.filter((certificate) => certificate.featured);
