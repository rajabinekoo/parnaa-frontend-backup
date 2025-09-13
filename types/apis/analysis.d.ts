interface IAbnormalitiesDto {
  name: string
  details: string
}

interface IAbnormalitiesPureDto {
  overallStatus: 'AbnormalitiesFound'
  abnormalFindings: IAbnormalitiesDto[]
  borderlineFindings: IAbnormalitiesDto[]
  recommendations: {
    potentialConditions: string[]
    suggestedFollowUpTests: string[]
    generalAdvice: string[]
  }
}
