import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Logo from "../../images/logo.png";
import LogoDark from "../../images/logo.png";
import Head from "../../layout/head/Head";
import AuthFooter from "./AuthFooter";
import {
  Block,
  BlockContent,
  BlockDes,
  BlockHead,
  BlockTitle,
  Button,
  Icon,
  PreviewCard,
} from "../../components/Component";
import { Spinner } from "reactstrap";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../mes-composants/Slices/authSlice";

const Register = () => {
  const [passState, setPassState] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading, authUser, error } = useSelector(state => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    dispatch(registerUser({
      first_name: data.name,
      last_name: data.name, // you can add separate fields if needed
      email: data.email,
      password: data.passcode,
      password_confirmation: data.passcode,
      tel: data.phone, // optional fields to satisfy backend validation
      role: "etudiant"
    }));
  };

  useEffect(() => {
    if (authUser) {
      navigate(`${process.env.PUBLIC_URL}/`);
    }
  }, [authUser]);

  return (
    <>
      <Head title="S'inscrire" />
      <Block className="nk-block-middle nk-auth-body wide-xs">
        <div className="brand-logo pb-4 text-center">
          <Link to={`${process.env.PUBLIC_URL}/`} className="logo-link">
            <img className="logo-light logo-img logo-img-lg" src={Logo} alt="logo" />
            <img className="logo logo-img logo-img-lg" src={LogoDark} alt="logo" />
          </Link>
        </div>
        <PreviewCard bodyClass="card-inner-lg">
          <BlockHead>
            <BlockContent>
              <BlockTitle tag="h4">S'inscrire</BlockTitle>
              <BlockDes>
                <p>Créer un nouveau compte Tawjih Ba3d Lbac</p>
              </BlockDes>
            </BlockContent>
          </BlockHead>

          {error && <div className="alert alert-danger text-center">{error}</div>}

          <form className="is-alter" onSubmit={handleSubmit(onSubmit)}>
            <div className="form-group">
              <label className="form-label" htmlFor="name">Nom</label>
              <div className="form-control-wrap">
                <input
                  type="text"
                  id="name"
                  {...register("name", { required: true })}
                  placeholder="Entrez votre nom"
                  className="form-control-lg form-control"
                />
                {errors.name && <p className="invalid">Ce champ est requis</p>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="email">Email</label>
              <div className="form-control-wrap">
                <input
                  type="email"
                  id="email"
                  {...register("email", { required: true })}
                  className="form-control-lg form-control"
                  placeholder="Entrez votre email"
                />
                {errors.email && <p className="invalid">Ce champ est requis</p>}
              </div>
            </div>

            
            <div className="form-group">
              <label className="form-label" htmlFor="phone">Numéro de téléphone</label>
              <div className="form-control-wrap">
                <input
                  type="number"
                  id="phone"
                  {...register("phone", { required: true })}
                  className="form-control-lg form-control"
                  placeholder="Entrez votre numéro de téléphone"
                />
                {errors.email && <p className="invalid">Ce champ est requis</p>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="passcode">Mot de passe</label>
              <div className="form-control-wrap">
                <a
                  href="#toggle"
                  onClick={(e) => { e.preventDefault(); setPassState(!passState); }}
                  className={`form-icon lg form-icon-right passcode-switch ${passState ? "is-hidden" : "is-shown"}`}
                >
                  <Icon name="eye" className="passcode-icon icon-show" />
                  <Icon name="eye-off" className="passcode-icon icon-hide" />
                </a>
                <input
                  type={passState ? "text" : "password"}
                  id="passcode"
                  {...register("passcode", { required: "Ce champ est requis" })}
                  placeholder="Entrez votre mot de passe"
                  className="form-control-lg form-control"
                />
                {errors.passcode && <span className="invalid">{errors.passcode.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <Button type="submit" color="primary" size="lg" className="btn-block">
                {loading ? <Spinner size="sm" color="light" /> : "S'inscrire"}
              </Button>
            </div>
          </form>

          <div className="form-note-s2 text-center pt-4">
            Vous avez déjà un compte ?{" "}
            <Link to={`${process.env.PUBLIC_URL}/auth-login`}>
              <strong>Connectez-vous</strong>
            </Link>
          </div>
        </PreviewCard>
      </Block>
      <AuthFooter />
    </>
  );
};

export default Register;
