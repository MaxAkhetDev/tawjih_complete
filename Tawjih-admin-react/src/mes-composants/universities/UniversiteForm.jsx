import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { Row, Col, Form, FormGroup, Label, Input, Button } from "reactstrap";
import { addUniversite, createUniversite, updateUniversite } from "../Slices/universiteSlice";

const UniversiteForm = ({ mode = "add", initialData = {}, onSuccess }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    abr: "",
    nom_fr: "",
    nom_ar: "",
    tel: "",
    email: "",
    duree_formation: "",
    tarif: "",
    internat: false,
    status: "",
  });

  useEffect(() => {
    if (mode === "edit" && initialData) {
      setFormData({ ...initialData });
    }
  }, [mode, initialData]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mode === "edit") {
      dispatch(addUniversite({ id: initialData.id, ...formData })).then(() => onSuccess?.());
    } else {
      dispatch(addUniversite(formData)).then(() => onSuccess?.());
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Row className="g-4">
        <Col md="6">
          <FormGroup>
            <Label>Abréviation</Label>
            <Input type="text" name="abr" value={formData.abr} onChange={handleChange} required />
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label>Nom (Fr)</Label>
            <Input type="text" name="nom_fr" value={formData.nom_fr} onChange={handleChange} required />
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label>Nom (Ar)</Label>
            <Input type="text" name="nom_ar" value={formData.nom_ar} onChange={handleChange} required />
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label>Téléphone</Label>
            <Input type="text" name="tel" value={formData.tel} onChange={handleChange} required />
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label>Email</Label>
            <Input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label>Durée de formation (en années)</Label>
            <Input type="number" name="duree_formation" value={formData.duree_formation} onChange={handleChange} required />
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label>Tarif</Label>
            <Input type="text" name="tarif" value={formData.tarif} onChange={handleChange} required />
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup>
            <Label>Statut</Label>
            <Input type="select" name="status" value={formData.status} onChange={handleChange} required>
              <option value="">-- Choisir --</option>
              <option value="public">Public</option>
              <option value="privé">Privé</option>
            </Input>
          </FormGroup>
        </Col>
        <Col md="6">
          <FormGroup check>
            <Label check>
              <Input type="checkbox" name="internat" checked={formData.internat} onChange={handleChange} /> Internat disponible
            </Label>
          </FormGroup>
        </Col>
        <Col md="12" className="text-end">
          <Button color="primary" type="submit">
            {mode === "edit" ? "Modifier" : "Enregistrer"}
          </Button>
        </Col>
      </Row>
    </Form>
  );
};

export default UniversiteForm;
