import { useDispatch, useSelector } from "react-redux";
import { getTaches } from "../Slices/tacheSlice";
import { useEffect } from "react";


// const { loading,dbTaches,error } = useSelector(st => st.tache);
// const dispatch = useDispatch();

var today = new Date();
var dd = String(today.getDate()).padStart(2, "0");
var mm = String(today.getMonth() + 1).padStart(2, "0");
var yyyy = today.getFullYear();

var tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
/*
var t_dd = String(tomorrow.getDate()).padStart(2, "0");
var t_mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
var t_yyyy = tomorrow.getFullYear();
*/

var yesterday = new Date(today);
yesterday.setDate(today.getDate() - 1);
var y_dd = String(yesterday.getDate()).padStart(2, "0");
var y_mm = String(yesterday.getMonth() + 1).padStart(2, "0");
var y_yyyy = yesterday.getFullYear();

var YM = yyyy + "-" + mm;
var YESTERDAY = y_yyyy + "-" + y_mm + "-" + y_dd;
var TODAY = yyyy + "-" + mm + "-" + dd;

var month = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

export const returnDate = (date) => {
  if (date !== undefined) {
    const dateSection = date.split("-");
    let newDate = dateSection[2] + " " + month[Number(dateSection[1]) - 1] + " " + dateSection[0];
    return newDate;
  }
};
// export const data = () => {
//   return(
//     {
//       loading? ():()
//     }
//   )
// }
export const events=()=>{
  const dispatch = useDispatch();
  const { loading,dbTaches,error } = useSelector(st => st.tache);

  useEffect(()=>{
    dispatch(getTaches());
    // console.log(dbUsers);
    
}, [dispatch])
  
  const data = [{
      id: "default-event-id-" + Math.floor(Math.random() * 9999999),
      title: "Reader will be distracted",
      start: YM + "-03",
      end: YM + "-03",
      className: "fc-event-danger",
      type: { value: "fc-event-danger", label: "Conférences" },
      description: "Use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden.",
    }]
    let data2=[];
  if (loading){
""
  }else{
    data2 = dbTaches.map((el)=>
      {
        id = el.id,
        title = el.title,
        start= YM + "-03",
        end= YM + "-03",
        className= "fc-event-danger",
        type= { value: "fc-event-danger", label: "Conférences" },
        description= "Use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden."
      }
    )
     
  }

  return data
  // const events = [
  //   {
  //     id: "default-event-id-" + Math.floor(Math.random() * 9999999),
  //     title: "Reader will be distracted",
  //     start: YM + "-03",
  //     end: YM + "-03",
  //     className: "fc-event-danger",
  //     type: { value: "fc-event-danger", label: "Conférences" },
  //     description: "Use a passage of Lorem Ipsum, you need to be sure there isn't anything embarrassing hidden.",
  //   },
    
  // ];
}
export const eventOptions = [
  { value: "fc-event-primary", label: "Entreprise" },
  { value: "fc-event-success", label: "Séminaires" },
  { value: "fc-event-info", label: "Conférences" },
  { value: "fc-event-warning", label: "Réunion" },
  { value: "fc-event-danger", label: "Dîners d'affaires" },
  { value: "fc-event-pink", label: "Privé" },
  { value: "fc-event-primary-dim", label: "Enchères" },
  { value: "fc-event-success-dim", label: "Événements de réseautage" },
  { value: "fc-event-info-dim", label: "Lancements de produits" },
  { value: "fc-event-warning-dim", label: "Collecte de fonds" },
  { value: "fc-event-danger-dim", label: "Sponsorisé" },
  { value: "fc-event-pink-dim", label: "Événements sportifs" },
];
