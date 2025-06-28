import { useEffect, useRef, React } from 'react'
import '../ToolStyles/DateSelect.css'


function DateSelect() {

  const dateList = [];

  function DateData(){
    const today = new Date();
    const todaysdate = today.getDate();
    const todaysMonth = today.getMonth();
    console.log(todaysMonth);
    const month31 = [0,2,4,6,7,9,11];
    const week = ["Wed","Thur","Fri","Sat","Sun","Mon","Tue"];
  
    function numberOfDays(){
      if (month31.includes(todaysMonth)){
        return 31;
      }else if (todaysMonth === 1){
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
    for (let i = todaysdate; i <= numberOfDays(); i++) {
      dateList.push({
        week : week[new Date(`${today.getFullYear()}-${todaysMonth}-${i}`).getDay()],
        date : i
      })
    }
  }DateData();

  
  return (
    <div className="date-scroll-wrapper">
      <div className='date-box'>
        {
          dateList.map((dateData,index) =>{
            return(
              <div className="each-date" key={index}>
                <div>{dateData.week}</div>
                <div>{dateData.date}</div>
              </div>
            )
          })
        }
      </div>
    </div>
  )
}

export default DateSelect;