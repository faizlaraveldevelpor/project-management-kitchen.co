"use client"

import * as React from "react"

import { Calendar } from "@/components/ui/calendar"

export function DueDateCalander({TaskNameUpdateform}) {
  const [date, setDate] = React.useState(new Date())

  
  React.useEffect(()=>{
 TaskNameUpdateform.append("dueDate",date)
  },[date])
  return (
<>
     
    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      className="rounded-md border shadow-sm"
      captionLayout="dropdown"
    />
    </>
  )
}


