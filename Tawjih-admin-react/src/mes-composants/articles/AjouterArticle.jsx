import React, { useRef, useState } from "react";
import Content from "../../layout/content/Content";
import Head from "../../layout/head/Head";
import {
  Block,
  BlockDes,
  PreviewCard,
  BlockHead,
  BlockHeadContent,
  BlockTitle,
  BackTo,
  Button,
} from "../../components/Component";
// import { useForm } from "react-hook-form";
// import classNames from "classnames";
// import { Row, Col,  Label, Form } from "reactstrap";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../Slices/authSlice";
import ArticleForm from "./ArticleForm";

export default function AjouterArticle() {
  const dispatch=useDispatch();
  // const { register, watch, handleSubmit, formState: { errors } } = useForm();
  // const onFormSubmit = (e) => {
  //   console.log(e);
  //   dispatch(registerUser(e))


  // };
  // const formClass = classNames({
  //   // "form-validate": true,
  //   // "is-alter": alter,
  // });
  // const password = useRef()
  // const password_confirmation = useRef()
  // password.current = watch("password");
  // const [formData, setFormData] = useState({
  //   first_name: "",
  //   last_name: "",
  //   tel: "",
  //   email: "",
  //   role: "",
  //   password: "",
  //   password_confirmation: "",
  // });
  // const onInputChange = (e) => {
    // setFormData({ ...formData, [e.target.name]: e.target.value });    
  // };
  return (
    <React.Fragment>
      <Head title="Article"></Head>
      <Content page="component">
        <BlockHead size="lg" wide="sm">
          <BlockHeadContent>
            <BackTo link="/articles" icon="arrow-left">
              Liste des Articles
            </BackTo>
            <BlockTitle tag="h2" className="fw-normal">
              Formulaire d'Ajout d'un Article
            </BlockTitle>
            <BlockDes>
              {/* <p className="lead">
                With validation using the react-hook-form package, you can simply add validation on clientside before
                submit form. Look up the{" "}
                <a target="_blank" rel="noreferrer" href="https://react-hook-form.com/">
                  documentation
                </a>{" "}
                for further details
              </p> */}
            </BlockDes>
          </BlockHeadContent>
        </BlockHead>

        {/* <Block size="lg">
          <BlockHead>
            <BlockHeadContent>
              <BlockTitle tag="h5">Validation - Regular Style</BlockTitle>
              <BlockDes>
                <p>Below example helps you to build your own form nice way.</p>
              </BlockDes>
            </BlockHeadContent>
          </BlockHead>
          <PreviewCard>
            <FormValidationComponent id="form-1" />
          </PreviewCard>
        </Block> */}

        <Block size="lg">
          {/* <BlockHead>
            <BlockHeadContent>
              <BlockTitle tag="h5">Validation - Alternate Style</BlockTitle>
              <BlockDes>
                <p>Below example helps you to build your own form nice way.</p>
              </BlockDes>
            </BlockHeadContent>
          </BlockHead> */}
          <PreviewCard>
            <ArticleForm id="form-2" alter />
          </PreviewCard>
        </Block>
      </Content>
    </React.Fragment>
  );
};
// export default AjouterArticle;
