import React from 'react'
import '../ToolStyles/CalenderDates.css'

function CalenderDates() {
  const dateList = [];
  function DateData(){
    const today = new Date();
    const todaysdate = today.getDate();
    const todaysMonth = today.getMonth();
    const month31 = [0,2,4,6,7,9,11];
    const week = ["Tue","Wed","Thur","Fri","Sat","Sun","Mon"];
  
    function numberOfDays(Month){
      if (month31.includes(Month)){
        return 31;
      }else if (Month === 1){
        return(today.getFullYear() % 4 === 0 ? 29 : 28);
      }else{
        return 30;
      }
      
    }

    for (let i = 1; i < todaysdate; i++) {
      dateList.push({
        week : week[new Date(`${today.getFullYear()}-${todaysMonth}-${i}`).getDay()],
        date : i
      })
    }
    for (let i = todaysdate; i <= numberOfDays(todaysMonth); i++) {
      dateList.push({
        week : week[new Date(`${today.getFullYear()}-${todaysMonth}-${i}`).getDay()],
        date : i
      })
    }
  
  let startDay = new Date(`${today.getFullYear()}-${todaysMonth}-${1}`).getDay();
  let endDay = new Date(`${today.getFullYear()}-${todaysMonth}-${numberOfDays(todaysMonth)}`).getDay();
  if(startDay < 6){
    let numberOfDaysToBeAdded = startDay + 1;
    for (let i=0;i<numberOfDaysToBeAdded;i++){
      dateList.unshift(
        {
          week : week[new Date(`${today.getFullYear()}-${todaysMonth-1}-${numberOfDays(todaysMonth-1) - i}`).getDay()],
          date : numberOfDays(todaysMonth-1) - i
        }
      )
    }
  }
  if(endDay !== 5){
    let numberOfDaysToBeAdded = 5 - endDay > 0 ? 5-endDay : 6;
    for (let i=1;i<=numberOfDaysToBeAdded;i++){
      dateList.push(
        {
          week : week[new Date(`${todaysMonth === 11 ? today.getFullYear() + 1 : today.getFullYear()}-${todaysMonth + 1 > 11? 0 : todaysMonth + 1}-${i}`).getDay()],
          date : i
        }
      )
    }
  }
  }DateData();
  return (
    <div className='outerdatebox'>
      {
        dateList.map((eachDate,key) =>{
          return(
          <div key={key} className='date-container'>
            <div style={{
              padding : '5px',
              width : "20px",
              borderRadius: '60px',
              color : eachDate.date == new Date().getDate() ? 'white':'black',
              background : eachDate.date == new Date().getDate() ? 'blue':'white'
              }}>{eachDate.date}</div>
          </div>
          );
        })
      }
    </div>
)
}

export default CalenderDates;