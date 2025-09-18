import { twMerge } from 'tailwind-merge'
import { HiOutlineTrash } from 'react-icons/hi2'

import { Button } from '@/components/molecules/button'
import { EmptySvg } from '@/components/atoms/empty-svg'
import { timeToPersianlocale } from '@/utils/tools/persianTime'
import { statusBgColor, statusTextColor } from '@/utils/constants/status'

const headers = ['#', 'عنوان', 'تاریخ', 'وضعیت کلی', 'کنترل']

interface IAnalyticsHistoryProps {
  data?: IAnalyticHistory[]
}

export const AnalyticsHistory: React.FC<IAnalyticsHistoryProps> = ({
  data,
}) => {
  const empty = !Array.isArray(data) || data?.length === 0
  return (
    <section className="max-w-screen overflow-x-auto mt-4 border-2 border-gray-200 rounded-xl">
      <table className="w-full divide-y divide-gray-300">
        <thead className="bg-gray-100">
          <tr>
            {headers.map((h, i) => (
              <th
                key={i}
                scope="col"
                className="text-nowrap py-3.5 pr-3 pl-4 text-right text-sm font-semibold text-gray-700 sm:pl-6"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        {!empty ? (
          <tbody className="divide-y divide-gray-200">
            {data.map((row, index) => (
              <tr key={index}>
                <td className="py-4 pr-3 pl-4 text-sm font-medium whitespace-nowrap text-gray-900 sm:pl-6">
                  {index + 1}
                </td>
                <td className="px-3 py-4 text-sm whitespace-nowrap">
                  {row.title}
                </td>
                <td className="px-3 py-4 text-sm whitespace-nowrap">
                  {timeToPersianlocale(row.createdAt)}
                </td>
                <td className="px-3 py-4 text-sm max-w-[300px] text-right">
                  <div
                    className={twMerge(
                      'flex items-center gap-2 px-3',
                      statusTextColor[row.status]
                    )}
                  >
                    <div
                      className={twMerge(
                        'w-[10px] h-[10px] rounded-full',
                        statusBgColor[row.status]
                      )}
                    ></div>
                    <p>{row.status}</p>
                  </div>
                </td>
                <td className="relative py-4 pr-4 pl-3 text-right text-sm font-medium whitespace-nowrap sm:pr-6">
                  <Button
                    color="danger"
                    variant="ghost"
                    className="flex items-center justify-center gap-1"
                  >
                    <HiOutlineTrash className="w-6 h-6" />
                    <span>حذف سابقه</span>
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        ) : (
          <tbody>
            <tr>
              <td colSpan={5}>
                <div className="w-full min-h-[200px] flex flex-col gap-2 items-center justify-center">
                  <EmptySvg />
                  <p className="text-small text-gray-400 font-semibold">
                    هیچ سابقه ای وجود ندارد
                  </p>
                </div>
              </td>
            </tr>
          </tbody>
        )}
      </table>
    </section>
  )
}

// export const AnalyticsHistory: React.FC = () => {
//   return (
//     <section>
//       <p className="font-semibold text-lg md:text-xl line-clamp-1">
//         سابقه گفت‌و‌گو
//       </p>
//       <table>
//         <thead>
//           <th>#</th>
//           <th>عنوان</th>
//           <th>تاریخ</th>
//           <th>وضعیت کلی</th>
//         </thead>
//       </table>
//     </section>
//   )
// }
