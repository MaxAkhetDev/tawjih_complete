import React, { useState } from "react";
import Content from "../../layout/content/Content";
import Head from "../../layout/head/Head";
import Icon from "../../components/icon/Icon";
import classnames from "classnames";

import {
    Button,
    Modal,
    ModalHeader,
    ModalBody,
    ModalFooter,

    Nav,
    NavLink,
    NavItem,
    TabContent,
    TabPane,
    } from "reactstrap";
    import { Block, BlockHead, BlockHeadContent, BlockTitle, BlockDes, BackTo } from "../../components/block/Block";
    import { PreviewCard, CodeBlock } from "../../components/preview/Preview";
import ArticleFormUpdate from "./ArticleFormUpdate";

export default function EditArticle({article}) {
    const [modal, setModal] = useState(false);
    const [modalSm, setModalSm] = useState(false);
    const [modalLg, setModalLg] = useState(false);
    const [modalTop, setModalTop] = useState(false);
    const [modalBtm, setModalBtm] = useState(false);
    const [modalZoom, setModalZoom] = useState(false);
    const [modalForm, setModalForm] = useState(false);
    const [modalTab, setModalTab] = useState(false);
    const [modalSuccess, setModalSuccess] = useState(false);
    const [modalFail, setModalFail] = useState(false);
    const [activeTab, setActiveTab] = useState("1");

    const toggle = () => setModal(!modal);
    const toggleSm = () => setModalSm(!modalSm);
    const toggleLg = () => setModalLg(!modalLg);
    const toggleTop = () => setModalTop(!modalTop);
    const toggleBtm = () => setModalBtm(!modalBtm);
    const toggleZoom = () => setModalZoom(!modalZoom);
    const toggleForm = () => setModalForm(!modalForm);
    const toggleTab = () => setModalTab(!modalTab);
    const toggleSuccess = () => setModalSuccess(!modalSuccess);
    const toggleModalFail = () => setModalFail(!modalFail);

    //   const code = ;
    return (
            <React.Fragment>
                <Button color="primary" className="btn-sm" onClick={toggleForm}>
                    <Icon name="edit" />
                </Button>
                <Modal size="lg"  isOpen={modalForm} toggle={toggleForm}>
                  <ModalHeader
                    toggle={toggleForm}
                    close={
                      <button className="close" onClick={toggleForm}>
                        <Icon name="cross" />
                      </button>
                    }
                  >
                    Les Information de l'Article
                  </ModalHeader>
                  <ModalBody>
                    <ArticleFormUpdate id="form-2" alter article={article} />
                  </ModalBody>
                  <ModalFooter className="bg-light">
                    <span className="sub-text">Modal Footer Text</span>
                  </ModalFooter>
                </Modal>
            </React.Fragment>
            );
    };