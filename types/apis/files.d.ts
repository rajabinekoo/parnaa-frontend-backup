type docProcessingStatus = 'done' | 'processing'

interface IFilesStatus {
  _id: string
  filename: string
  createdAt: string
  status: docProcessingStatus
}

interface IUploadDocumentResDto {
  file: {
    _id: string
  }
}
