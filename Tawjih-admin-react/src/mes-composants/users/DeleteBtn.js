import React from "react";
import { Button } from "reactstrap";
import { Icon } from "../../components/Component";
import { useDispatch } from "react-redux";
import { deleteUser } from "../Slices/userSlice";
import Swal from "sweetalert2";

export default function DeleteBtn({user}){
    const dispatch=useDispatch();
    // const deleteHandler = ()=>{
    //     dispatch(deleteUser(user.id))
    // }

    const handleAdvanced3 = () => {
        Swal.fire({
            title: "Etes-vous sûr?",
            text: "Vous ne pourrez pas revenir en arrière!",
            icon: "warning",
            showCancelButton: true,
            cancelButtonText: "Annuler",
            confirmButtonText: "Oui, supprimez-le!",
        }).then((result) => {
            if (result.isConfirmed) {
                Swal.fire("Supprimé!", "Votre utilisateur a été supprimé.", "success");
                dispatch(deleteUser(user.id))
            }
        });
        };

    return(
        <React.Fragment>
            <Button color="danger" onClick={()=>handleAdvanced3()}>
                <Icon name="trash" />
            </Button>
        </React.Fragment>
        
    )
}