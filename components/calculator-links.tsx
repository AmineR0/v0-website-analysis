const links = {
  ar: [["min-national", "النقطة المطلوبة"], ["general-avg", "المعدل العام"], ["by-track", "الوطني حسب الشعبة"]],
  fr: [["minimum", "Note minimale"], ["general", "Moyenne générale"], ["track", "National par filière"]],
}

export function CalculatorLinks({ language }: { language: keyof typeof links }) {
  return <nav aria-label={language === "ar" ? "انتقل إلى الحاسبة" : "Accès aux calculateurs"}
    className="flex flex-wrap justify-center gap-x-5 gap-y-1">
    {links[language].map(([id, label]) => <a key={id} href={`#${id}`}
      className="inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">{label}</a>)}
  </nav>
}
