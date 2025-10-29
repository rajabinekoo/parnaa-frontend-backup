interface IFile {
  _id: string
  filename: string
  createdAt: string
  status: 'pending' | 'done'
  fileLabResultOverallStatus: string
}
