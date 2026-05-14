export type QuizAnswer = {
  question: string
  answer: string
}

export type QuestionResponse = {
  question: string
  options: string[]
  reasoning: string
}

export type ServiceRecommendation = {
  serviceId: string
  serviceName: string
  fitScore: number
  whyItFits: string
  gettingStarted: string
}

export type RecommendationResponse = {
  persona: string
  summary: string
  recommendations: ServiceRecommendation[]
}

export type AWSService = {
  id: string
  name: string
  category: "compute" | "storage" | "database" | "ai_ml" | "networking" | "security" | "devops" | "analytics"
  solves: string[]
  idealFor: string[]
  avoidIf: string[]
  description: string
}
