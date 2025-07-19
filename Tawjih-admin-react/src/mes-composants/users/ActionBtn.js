import React, { useState } from "react";
import EditModal from "./EditModal";
import { Button } from "reactstrap";

export default function ActionBtn (){
const [modalForm, setModalForm] = useState(false);

const toggleForm = () => setModalForm(!modalForm);

    return(
        <React.Fragment>

            <Button color="primary" className="btn-sm" onClick={toggleForm}>
                <Icon name="edit" />
            </Button>
            <EditModal />

            <Button color="danger" className="btn-sm" >
                <Icon name="trash" />
            </Button>

        </React.Fragment>
    )
}