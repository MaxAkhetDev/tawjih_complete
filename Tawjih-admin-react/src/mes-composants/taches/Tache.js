import React, { useState, useEffect } from "react";
import Content from "../../layout/content/Content";
import Head from "../../layout/head/Head";
import CalenderApp from "./Calender";
import DatePicker from "react-datepicker";
import { Modal, ModalBody,  ModalHeader, Button, Spinner } from "reactstrap";
import {
  Block,
  BlockBetween,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  Col,
  Icon,
  PreviewAltCard,
  Row,
  RSelect,
} from "../../components/Component";
import { eventOptions, events } from "./TacheData";
import { useForm } from "react-hook-form";
import { setDateForPicker } from "../../utils/Utils";
import { useDispatch, useSelector } from "react-redux";
import { getTaches, addTache, deleteTache, updateTache } from "../Slices/tacheSlice";
import Swal from "sweetalert2";

const Taches = () => {
  const dispatch = useDispatch();
  const { loading,dbTaches,error } = useSelector(st => st.tache);
  const [data,setData] = useState([]);
  const [mockEvents, updateEvent] = useState([]);
  useEffect(()=>{
    dispatch(getTaches());
    // console.log(dbUsers);
    
  }, [dispatch])
  useEffect(() => {
    if (!loading && dbTaches) {
      const formattedTaches = dbTaches.map(el => ({
        id: "default-event-id-"+ el.id,
        idd: el.id,
        title: el.titre,
        start: el.date_debut, // You might want to use actual dates from your data
        end: el.date_fin,
        className: el.className,
        type: { value: el.className, label: el.categorie },
        description: el.description
      }));
      setData(formattedTaches);
      updateEvent(formattedTaches);
      console.log(formattedTaches);
      console.log(data);
      // console.log(mockEvents);
      
      // updateEvent(data)
    }
  }, [loading, dbTaches]);
  // useEffect(() => {
  //   updateEvent(data);
  // }, [data]);
  var today = new Date();
  var mm = String(today.getMonth() + 1).padStart(2, "0");
  var yyyy = today.getFullYear();
  var YM = yyyy + "-" + mm;
 
    
  const [modal, setModal] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    startDate: new Date(),
    startTime: new Date(),
    endTime: new Date(),
    endDate: new Date(),
    theme:{
      value: "fc-event-primary",
      label: "Entreprise",
    }
  });
  const [theme, settheme] = useState("");
  const toggle = () => {
    setModal(!modal);
  };
  const { reset, register, handleSubmit, formState: { errors } } = useForm();

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      startDate: new Date(),
      startTime: new Date(),
      endTime: new Date(),
      endDate: new Date(),
      theme:{
        value: "fc-event-primary",
        label: "Entreprise",
      }
    });
  };

  const onFormCancel = () => {
    setModal(false);
    resetForm();
  };
  const handleFormSubmit = (form) => {
    console.log(form);
    
    let newEvent = {
      // id: "default-event-id-" + Math.floor(Math.random() * 9999999),
      titre: form.title,
      date_debut: `${form.startDate.getFullYear()}-${String(form.startDate.getMonth() + 1).padStart(2, '0')}-${String(form.startDate.getDate()).padStart(2, '0')} ${String(form.startTime.getHours()).padStart(2, '0')}:${String(form.startTime.getMinutes()).padStart(2, '0')}:${String(form.startTime.getSeconds()).padStart(2, '0')}`,//new Date(el.created_at).toLocaleDateString()+" "+new Date(el.created_at).toLocaleTimeString()
      date_fin: `${form.endDate.getFullYear()}-${String(form.endDate.getMonth() + 1).padStart(2, '0')}-${String(form.endDate.getDate()).padStart(2, '0')} ${String(form.endTime.getHours()).padStart(2, '0')}:${String(form.endTime.getMinutes()).padStart(2, '0')}:${String(form.endTime.getSeconds()).padStart(2, '0')}`,//setDateForPicker(form.endDate)
      description: form.description,
      categorie: form.theme.label,
      className: form.theme.value,
      user_id:1
      // className: theme.value,
      // type: theme,
    };
    console.log(newEvent);
    dispatch(addTache(newEvent))
    // updateEvent([...mockEvents, newEvent]);
    // settheme({
    //   value: "fc-event-primary",
    //   label: "Company",
    // });
    Swal.fire({
        icon: "success",
        title: "Bon travail",
        text: "Votre tache a été ajouté",
        focusConfirm: false,
    });
    toggle();
    resetForm();
  };

  const editEvent = (formData) => {
    // console.log(formData);
    let data = {
      titre : formData.title,
      date_debut : `${formData.startDate.getFullYear()}-${String(formData.startDate.getMonth() + 1).padStart(2, '0')}-${String(formData.startDate.getDate()).padStart(2, '0')} ${String(formData.startTime.getHours()).padStart(2, '0')}:${String(formData.startTime.getMinutes()).padStart(2, '0')}:${String(formData.startTime.getSeconds()).padStart(2, '0')}`,
      date_fin : `${formData.endDate.getFullYear()}-${String(formData.endDate.getMonth() + 1).padStart(2, '0')}-${String(formData.endDate.getDate()).padStart(2, '0')} ${String(formData.endTime.getHours()).padStart(2, '0')}:${String(formData.endTime.getMinutes()).padStart(2, '0')}:${String(formData.endTime.getSeconds()).padStart(2, '0')}`,
      description : formData.description,
      className : formData.className,
      categorie : formData.type.label,
      user_id : 1
    }
    console.log(data);
    
    let updatedTache = {
      content : data,
      id : formData.idd
    }
    dispatch(updateTache(updatedTache))
    Swal.fire({
        icon: "info",
        title: "Bon travail",
        text: "Votre tache a été mis à jour",
        focusConfirm: false,
    });
    
    // let newEvents = mockEvents;
    // const index = newEvents.findIndex((item) => item.id === formData.id);
    // events[index] = formData;
    // updateEvent([...events]);
  };

  const deleteEvent = (id) => {
    // let filteredEvents = mockEvents.filter((item) => item.id !== id);
    // updateEvent(filteredEvents);
    console.log(id);
    Swal.fire({
      title: "Etes-vous sûr?",
      text: "Vous ne pourrez pas revenir en arrière!",
      icon: "warning",
      showCancelButton: true,
      cancelButtonText: "Annuler",
      confirmButtonText: "Oui, supprimez-le!",
    }).then((result) => {
        if (result.isConfirmed) {
            Swal.fire("Supprimé!", "Votre tache a été supprimé.", "success");
            dispatch(deleteTache(id))

        }
    });
    // dispatch(deleteTache(id))
  };

  useEffect(() => {
    reset(formData)
  }, [formData]);

  return (
    <React.Fragment>
      <Head title="Calendrier" />
      <Content>
        <Block>
          <PreviewAltCard className="bg-transparent" noBorder bodyClass="py-3 border-bottom border-light rounded-0">
            <BlockHead size="sm">
              <BlockBetween>
                <BlockHeadContent>
                  <BlockTitle page>Calendrier</BlockTitle>
                </BlockHeadContent>
                <BlockHeadContent>
                  <Button color="primary" onClick={toggle}>
                    <Icon name="plus" />
                    <span>Ajouter un Événement</span>
                  </Button>
                </BlockHeadContent>
              </BlockBetween>
            </BlockHead>
          </PreviewAltCard>
          {
            error ? (
              <UncontrolledAlert className="alert-icon" color="danger" fade={false}>
                <Icon name="cross-circle" />
                <strong>{error}</strong>!
                {/* <strong>Update failed</strong>! There is some technical issues. */}
              </UncontrolledAlert>
            ) :""
          }
          {
            loading ? (
              <Spinner type="grow" color="dark" />
          ) : (
          <Block>
            <PreviewAltCard noBorder>
              <CalenderApp events={mockEvents} onDelete={deleteEvent} onEdit={editEvent} />
            </PreviewAltCard>
          </Block>
          )
          }
        </Block>
      </Content>
      <Modal isOpen={modal} toggle={() => onFormCancel()} className="modal-md">
        <ModalHeader toggle={() => onFormCancel()}>Ajouter un Événement</ModalHeader>
        <ModalBody>
          <form className="form-validate is-alter" onSubmit={handleSubmit(handleFormSubmit)}>
            <Row className="gx-4 gy-3">
              <Col size="12">
                <div className="form-group">
                  <label className="form-label" htmlFor="event-title">
                    Titre
                  </label>
                  <div className="form-control-wrap">
                    <input
                      type="text"
                      id="event-title"
                      {...register('title', { required: true })}
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="form-control" />
                    {errors.title && <p className="invalid">Ce champs est obligatoire</p>}
                  </div>
                </div>
              </Col>
              <Col sm="6">
                <div className="form-group">
                  <label className="form-label">Date début &amp; Heure</label>
                  <Row className="gx-2">
                    <div className="w-55">
                      <div className="form-control-wrap">
                        <DatePicker
                          selected={formData.startDate}
                          onChange={(date) => setFormData({ ...formData, startDate: date })}
                          className="form-control date-picker"
                        />
                      </div>
                    </div>
                    <div className="w-45">
                      <div className="form-control-wrap has-timepicker">
                        <DatePicker
                          selected={formData.startTime}
                          onChange={(date) => setFormData({ ...formData, startTime: date })}
                          showTimeSelect
                          showTimeSelectOnly
                          timeIntervals={15}
                          timeCaption="Time"
                          dateFormat="h:mm aa"
                          className="form-control date-picker"
                        />
                      </div>
                    </div>
                  </Row>
                </div>
              </Col>
              <Col sm="6">
                <div className="form-group">
                  <label className="form-label">Date fin &amp; Heure</label>
                  <Row className="gx-2">
                    <div className="w-55">
                      <div className="form-control-wrap">
                        <DatePicker
                          selected={formData.endDate}
                          onChange={(date) => setFormData({ ...formData, endDate: date })}
                          className="form-control date-picker"
                        />
                      </div>
                    </div>
                    <div className="w-45">
                      <div className="form-control-wrap has-timepicker">
                        <DatePicker
                          selected={formData.endTime}
                          onChange={(date) => setFormData({ ...formData, endTime: date })}
                          showTimeSelect
                          showTimeSelectOnly
                          timeIntervals={15}
                          timeCaption="Time"
                          dateFormat="h:mm aa"
                          className="form-control date-picker"
                        />
                      </div>
                    </div>
                  </Row>
                </div>
              </Col>
              <Col size="12">
                <div className="form-group">
                  <label className="form-label" htmlFor="event-description">
                    Description
                  </label>
                  <div className="form-control-wrap">
                    <textarea
                      className="form-control"
                      id="event-description"
                      {...register('description', { required: true })}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      ></textarea>

                    {errors.description && <p className="invalid">Ce champs est obligatoire</p>}
                  </div>
                </div>
              </Col>
              <Col size="12">
                <div className="form-group">
                  <label className="form-label">Catégorie</label>
                  <div className="form-control-wrap">
                    <RSelect
                      options={eventOptions}
                      value={formData.theme}
                      onChange={(selected) => setFormData({ ...formData, theme: selected })}
                    />
                  </div>
                </div>
              </Col>
              <Col size="12">
                <ul className="d-flex justify-content-between gx-4 mt-1">
                  <li>
                    <Button type="submit" color="primary">
                      Ajouter un Événement
                    </Button>
                  </li>
                  <li>
                    <Button color="danger" className="btn-dim" onClick={() => onFormCancel()}>
                      Annuler
                    </Button>
                  </li>
                </ul>
              </Col>
            </Row>
          </form>
        </ModalBody>
      </Modal>
    </React.Fragment>
  );
};
export default Taches;
