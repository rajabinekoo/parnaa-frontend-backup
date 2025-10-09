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

type detailsStatus = 'غیرطبیعی' | 'نرمال' | 'مرزی'

interface IDetailsItemDto {
  name: string
  explanation: string
  patient_result: string
  reference_range: string | null
  status: detailsStatus
}

interface IDetailsDto {
  panel_name: string
  biomarkers: Array<IDetailsItemDto>
}
