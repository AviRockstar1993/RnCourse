export const getFormattedDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;

  return d.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
};

export const getMinusDate = (date:any,days:any) => 
{
  return new Date(date.getFullYear(),date.getMonth(),date.getDate() - days);
}