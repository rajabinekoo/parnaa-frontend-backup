interface IFile {
  _id: string
  filename: string
  testDate: string
  createdAt: string
  status: 'pending' | 'done'
  fileLabResultOverallStatus: string
}
