import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useTranslation } from 'react-i18next';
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
import { Form, Spinner, Alert } from "reactstrap";
import { useForm } from "react-hook-form";
import { loginUser } from "../../mes-composants/Slices/authSlice";

const Login = () => {
  const { t } = useTranslation();
  const [passState, setPassState] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { loading, error, authUser } = useSelector((state) => state.auth);

  const from = location.state?.from?.pathname || `${process.env.PUBLIC_URL}/`;

  const { register, handleSubmit, formState: { errors } } = useForm();

  const onFormSubmit = (formData) => {
    dispatch(loginUser({
      email: formData.name,
      password: formData.passcode
    }));
  };

  useEffect(() => {
    if (authUser) {
      switch (authUser.role) {
        case 'admin':
          navigate('/admin');
          break;
        case 'etudiant':
          navigate('/etudiant');
          break;
        case 'secretaire':
          navigate('/secretaire');
          break;
        case 'employee':
          navigate('/employee');
          break;
        default:
          navigate('/');
      }
    }
  }, [authUser]);

  return (
    <>
      <Head title={t('Connexion')}/>
      <Block className="nk-block-middle nk-auth-body wide-xs">
        <div className="brand-logo pb-4 text-center">
          <Link to={process.env.PUBLIC_URL + "/"} className="logo-link">
            <img className="logo-light logo-img logo-img-lg" src={Logo} alt="logo" />
            <img className="logo logo-img logo-img-lg" src={LogoDark} alt="logo" />
          </Link>
        </div>

        <PreviewCard bodyClass="card-inner-lg">
          <BlockHead>
            <BlockContent>
              <BlockTitle tag="h4">{t('Connexion')}</BlockTitle>
              <BlockDes>
                <p>{t('Accédez à votre compte avec votre email et mot de passe.')}</p>
              </BlockDes>
            </BlockContent>
          </BlockHead>

          {error && (
            <div className="mb-3">
              <Alert color="danger" className="alert-icon">
                <Icon name="alert-circle" /> {error}
              </Alert>
            </div>
          )}

          <Form className="is-alter" onSubmit={handleSubmit(onFormSubmit)}>
            <div className="form-group">
              <label className="form-label" htmlFor="default-01">{t('Email')}</label>
              <div className="form-control-wrap">
                <input
                  type="email"
                  id="default-01"
                  {...register("name", { required: t('Ce champ est requis') })}
                  placeholder={t('Entrez votre email')}
                  className="form-control-lg form-control"
                />
                {errors.name && <span className="invalid">{errors.name.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="password">{t('Mot de passe')}</label>
              <div className="form-control-wrap">
                <a
                  href="#toggle"
                  onClick={(e) => {
                    e.preventDefault();
                    setPassState(!passState);
                  }}
                  className={`form-icon lg form-icon-right passcode-switch ${passState ? "is-hidden" : "is-shown"}`}
                >
                  <Icon name="eye" className="passcode-icon icon-show" />
                  <Icon name="eye-off" className="passcode-icon icon-hide" />
                </a>
                <input
                  type={passState ? "text" : "password"}
                  id="password"
                  {...register("passcode", { required: t('Ce champ est requis') })}
                  placeholder={t('Entrez votre mot de passe')}
                  className="form-control-lg form-control"
                />
                {errors.passcode && <span className="invalid">{errors.passcode.message}</span>}
              </div>
            </div>

            <div className="form-group">
              <Button size="lg" className="btn-block" type="submit" color="primary">
                {loading ? <Spinner size="sm" color="light" /> : t('Se connecter')}
              </Button>
            </div>
          </Form>

          <div className="form-note-s2 text-center pt-4">
            {t('Nouveau ici ?')}{" "}
            <Link to={`${process.env.PUBLIC_URL}/auth-register`}>
              {t('Créer un compte')}
            </Link>
          </div>
        </PreviewCard>
      </Block>
      <AuthFooter />
    </>
  );
};

export default Login;
