export const statusTextColor: Record<detailsStatus, string> = {
  غیرطبیعی: 'text-danger-600',
  مرزی: 'text-orange-600',
  نرمال: 'text-green-600',
}

export const statusBgColor: Record<detailsStatus, string> = {
  غیرطبیعی: 'bg-danger-500',
  مرزی: 'bg-orange-400',
  نرمال: 'bg-green-600',
}

export const statusRowColor: Record<detailsStatus, string> = {
  غیرطبیعی: 'bg-danger-200',
  مرزی: 'bg-orange-100',
  نرمال: 'bg-gray-50',
}

export const resultTextColor: Record<detailsStatus, string> = {
  غیرطبیعی: 'text-danger-200',
  مرزی: 'text-orange-100',
  نرمال: 'text-gray-800',
}

export const statusLang = {
  fa: {
    غیرطبیعی: 'غیر‌طبیعی',
    مرزی: 'مرزی',
    نرمال: 'نرمال',
  } as Record<detailsStatus, string>,
  en: {
    غیرطبیعی: 'Abnormality',
    مرزی: 'Boundary',
    نرمال: 'Normal',
  } as Record<detailsStatus, string>,
}
