import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { Row, Col,  Label, Form } from "reactstrap";
import { useForm } from "react-hook-form";
import { Button, Icon } from "../../components/Component";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../Slices/authSlice";
import Swal from "sweetalert2";


const UserForm = ({ alter, id }) => {


    const {  reset, register, watch, handleSubmit, formState: { errors } } = useForm();
    const [formData, setFormData] = useState({
        first_name: "",
        last_name: "",
        tel: "",
        email: "",
        role: "",
        password: "",
        password_confirmation: "",
    });
    const resetForm = () => {
        setFormData({
            first_name: "",
            last_name: "",
            tel: "",
            email: "",
            role: "",
            password: "",
            password_confirmation: "",
        });
    };
    const formulaire=useRef()
    useEffect(() => {
        reset(formData)
        console.log(formData);

    }, [formData]);
    const dispatch=useDispatch();
    
    const onFormSubmit = (e) => {
        console.log(e);
        dispatch(registerUser(e))
        // reset(formData)
        
        // formulaire.reset();
        Swal.fire({
            icon: "success",
            title: "Bon travail",
            text: "Votre utilisateur a été ajouté",
            focusConfirm: false,
        });
        resetForm();
        

    };
    const formClass = classNames({
        "form-validate": true,
        "is-alter": alter,
    });
    const password = useRef()

    const [passState, setPassState] = useState(false);
    
    const password_confirmation = useRef()
    password.current = watch("password");
    
    const onInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });    
    };

    return (
        <React.Fragment>
        <Form className={formClass} onSubmit={handleSubmit(onFormSubmit)} innerRef={formulaire}>
            <Row className="g-gs">
            <Col md="6">
                <div className="form-group">
                <Label className="form-label" htmlFor="fv-full-name">
                    Prénom
                </Label>
                <div className="form-control-wrap">
                    <input
                    defaultValue={formData.first_name}
                    type="text"
                    // id="fv-full-name"
                    {...register('first_name', { required: true })}
                    onChange={(e) => onInputChange(e)}
                    className="form-control" />
                    {errors.first_name && <span className="invalid">Ce champs est obligatoire</span>}
                </div>
                </div>
            </Col>
            <Col md="6">
                <div className="form-group">
                <Label className="form-label" htmlFor="fv-full-name">
                    Nom
                </Label>
                <div className="form-control-wrap">
                    <input
                    defaultValue={formData.last_name}

                    type="text"
                    // id="fv-full-name"
                    {...register('last_name', { required: true })}
                    onChange={(e) => onInputChange(e)}
                    className="form-control" />
                    {errors.last_name && <span className="invalid">Ce champs est obligatoire</span>}
                </div>
                </div>
            </Col>
            <Col md="6">
                <div className="form-group">
                <Label className="form-label" htmlFor="fv-email">
                    E-mail
                </Label>
                <div className="form-control-wrap">
                    <input
                    defaultValue={formData.email}
                    type="email"
                    // id="fv-email"
                    {...register('email', {
                        required: true,
                        pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Adresse e-mail invalide",
                        },
                    })}
                    onChange={(e) => onInputChange(e)}
                    className="form-control" />
                    {errors.email && errors.email.type === "required" && <span className="invalid">Ce champs est obligatoire</span>}
                    {errors.email && errors.email.type === "pattern" && (
                    <span className="invalid">{errors.email.message}</span>
                    )}
                </div>
                </div>
            </Col>
            <Col md="6">
                <div className="form-group">
                <label className="form-label" htmlFor="password">
                    Mot de passe
                </label>
                <div className="form-control-wrap">
                    <a

                    // href="#password"
                    onClick={(ev) => {
                        ev.preventDefault();
                        setPassState(!passState);
                    }}
                    className={`form-icon lg form-icon-right passcode-switch ${passState ? "is-hidden" : "is-shown"}`}
                    >
                    <Icon name="eye" className="passcode-icon icon-show"></Icon>

                    <Icon name="eye-off" className="passcode-icon icon-hide"></Icon>
                    </a>
                    <input
                    // ref={password}
                    // type="text"
                    defaultValue={formData.password}

                    type={passState ? "text" : "password"}
                    // defaultValue={user.password}
                    // id="password"
                    {...register('password', {
                        required: "Ce champs est obligatoire",
                        minLength: {
                        value: 6,
                        message: "Le mot de passe doit comporter au moins 6 caractères",
                        },
                    })}
                    onChange={(e) => onInputChange(e)}
                    className={`form-control ${passState ? "is-hidden" : "is-shown"}`}
                    // defaultValue={formClass.password}
                    />
                    {errors.password && <span className="invalid">{errors.password.message}</span>}
                </div>
                </div>
            </Col>
            <Col md="6">
                <div className="form-group">
                <label className="form-label" htmlFor="rePassword">
                    Confirmé le Mot de passe
                </label>
                <div className="form-control-wrap">
                    <input
                    defaultValue={formData.password_confirmation}
                    // ref={password_confirmation}
                    type="password"
                    // id="rePassword"
                    className="form-control"
                    {...register('password_confirmation', {
                        required: "Ce champ est obligatoire",
                        validate: (value) => value === password.current || "Les mots de passe ne correspondent pas",
                    })}
                    onChange={(e) => onInputChange(e)}
                    // defaultValue={formClass.password_confirmation}
                    />
                    {errors.password_confirmation && <span className="invalid">{errors.password_confirmation?.message}</span>}
                </div>
                </div>
            </Col>
            <Col md="6">
                <div className="form-group">
                <Label className="form-label" htmlFor="fv-subject">
                    Téléphone
                </Label>
                <div className="form-control-wrap">
                    <input
                    defaultValue={formData.tel}

                    type="number"
                    // id="fv-subject"
                    {...register('tel', { required: true })}
                    onChange={(e) => onInputChange(e)}
                    className="form-control" />
                    {errors.tel && <span className="invalid">Ce champs est obligatoire</span>}
                </div>
                </div>
            </Col>
            <Col md="6">
                <div className="form-group">
                <Label className="form-label" htmlFor="fv-topics">
                    Role
                </Label>
                <div className="form-control-wrap">
                    <div className="form-control-select">
                    <select
                        defaultValue={formData.role}

                        className="form-control form-select"
                        id="fv-topics"
                        {...register('role', {
                        required: true,
                        })}
                        onChange={(e) => onInputChange(e)}
                        placeholder="Sélectionnez un role">
                        <option label="Sélectionnez un role" value=""></option>
                        <option value="admin">Admin</option>
                        <option value="etudiant">Etudiant</option>
                        <option value="employe">Employé</option>
                    </select>
                    {errors.role && <span className="invalid">Ce champs est obligatoire</span>}
                    </div>
                </div>
                </div>
            </Col>
            <Col md="12">
                <div className="form-group">
                <Button color="primary" size="lg">
                    Enregistrer
                </Button>
                </div>
            </Col>
            </Row>
        </Form>
        </React.Fragment>
    );
    };
export default UserForm;