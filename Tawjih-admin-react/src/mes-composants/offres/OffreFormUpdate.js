import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { Row, Col,  Label, Form, Input } from "reactstrap";
import { useForm } from "react-hook-form";
import { Button, Icon, PreviewCard } from "../../components/Component";
import { useDispatch, useSelector } from "react-redux";
import { updateOffre } from "../Slices/offreSlice";
import Swal from "sweetalert2";
import Dropzone from "react-dropzone";
import { preventDefault } from "@fullcalendar/core/internal";
import { Editor } from "@tinymce/tinymce-react";
import { useNavigate } from "react-router";
import { QuillComponent, QuillComponentMinimal } from "../../components/partials/rich-editor/QuillComponent";
import { useQuill } from "react-quilljs";


const OffreForm = ({ alter, offre, id }) => {


    const {  reset, register, watch, handleSubmit, formState: { errors } } = useForm();
    const [formData, setFormData] = useState({
        titre: offre.titre,
        prix: offre.prix,
        avantage: offre.avantage,
        description: offre.description,
        user_id:1,
    });
    const navigate=useNavigate()
    
    const formulaire=useRef()
    // const contenu=useRef()

    
    const dispatch=useDispatch();
    setTimeout(() => {
        // setFormData({...formData, image_principale: null, documents: null})   
        // navigate('/ajouter_article');
        
    }, 100000);
    const onFormSubmit = (e) => {
        // console.log(e);
        // let obj = {
        //     "titre": e.titre,
        //     "prix": e.prix,
        //     "avantage": e.avantage,
        //     "description": e.description,
        //     "user_id": 1,
        //     "id":offre.id

        // }
        const UpdatedOffre = {
            id : offre.id,
            content : e
        }
        console.log(e);
        
        
        // console.log(formDataFile)
        // console.log(file)
        // console.log(files)
        dispatch(updateOffre(UpdatedOffre))
        // reset(formData)
        
        // formulaire.reset();
        Swal.fire({
            icon: "success",
            title: "Bon travail",
            text: "Votre offre a été mise à jour",
            focusConfirm: false,
        });
        

    };
    const formClass = classNames({
        "form-validate": true,
        "is-alter": alter,
    });


      
    const onInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value}); 
        // setFormData({...formData, contenu: contenu.current.value})   
    };


        // let placeholder = "Hello World!";
        // const { quillRef } = useQuill({ placeholder });


      const modules = {
        toolbar: [
          ["bold", "italic", "underline", "strike"],
          [{ align: [] }],
    
          [{ list: "ordered" }, { list: "bullet" }],
          [{ indent: "-1" }, { indent: "+1" }],
        ],
      };
    
    //   const placeholder = "Compose an epic...";
    
      const formats = [
        "bold",
        "italic",
        "underline",
        "strike",
        "align",
        "list",
        "indent",
        "size",
        "header",
        "link",
        "image",
        "video",
        "color",
        "background",
      ];
      const { quill,quillRef } = useQuill({ modules, formats });
      useEffect(() => {
        if (quill) {
          quill.clipboard.dangerouslyPasteHTML(offre.avantage);
        }
      }, [quill]);
      

      useEffect(() => {
        reset(formData)
        console.log(formData);
        // console.log(quillRef);
        // console.log(quillRef.getText());
        if (quill) {
            // quill.clipboard.dangerouslyPasteHTML('<h1>React Hook for Quill!</h1>');
          }
        if (quill) {
        quill.on('text-change', (delta, oldDelta, source) => {
            
            // console.log('Text change!');
            // console.log(quill.getText()); // Get text only
            // console.log(quill.getContents()); // Get delta contents
            // console.log(quill.root.innerHTML); // Get innerHTML using quill
            // console.log(quillRef.current.firstChild.innerHTML); // Get innerHTML using quillRef
            setFormData({...formData, avantage: quillRef.current.firstChild.innerHTML})
        });
        }

    }, [formData,quill]);
      
    return (
        <React.Fragment>
        <Form className={formClass} onSubmit={handleSubmit(onFormSubmit)} >
            <Row className="g-gs">
            <Col md="6">
                <div className="form-group">
                <Label className="form-label" htmlFor="fv-full-name">
                    Titre
                </Label>
                <div className="form-control-wrap">
                    <input
                    defaultValue={formData.titre}
                    type="text"
                    // id="fv-full-name"
                    {...register('titre', { required: true })}
                    onChange={(e) => onInputChange(e)}
                    className="form-control" />
                    {errors.titre && <span className="invalid">Ce champs est obligatoire</span>}
                </div>
                </div>
            </Col>
            <Col md="6">
                <div className="form-group">
                <Label className="form-label" htmlFor="fv-subject">
                    Prix
                </Label>
                <div className="form-control-wrap">
                    <input
                    defaultValue={formData.prix}

                    type="number"
                    // id="fv-subject"
                    {...register('prix', { required: true })}
                    onChange={(e) => onInputChange(e)}
                    className="form-control" />
                    {errors.prix && <span className="invalid">Ce champs est obligatoire</span>}
                </div>
                </div>
            </Col>
            {/* <Col md="12">
                <div className="form-group">
                    <Label className="form-label" htmlFor="fv-message">
                    Contenu d'article
                    </Label>
                    <div className="form-control-wrap">
                    <textarea
                        type="textarea"
                        className="form-control form-control-sm"
                        ref={contenu}
                        // id="fv-message"
                        {...register('contenu', {
                        required: true,
                        })}
                        onChange={(e) => onInputChange(e)}
                        placeholder="Écrivez votre contenu" />
                    {errors.contenu && <span className="invalid">Ce champs est obligatoire</span>}
                    </div>
                </div>
            </Col> */}
            {/* <Col sm="6">
                <div className="form-group">
                  <label className="form-label">Default File Upload</label>
                  <div className="form-control-wrap">
                    <div className="form-file">
                      <Input
                        type="file"
                        // id="customFile"
                        {...register('image_principale', {
                            required: false,
                            })}
                            // onClick={e=>preventDefault(e)}
                        // onChange={(e) => onInputChange(e)}
                        onChange={(e) =>setFormData({...formData, image_principale: e.target.files[0]})   
                        }
                      />
                    </div>
                  </div>
                </div>
            </Col> */}
            <Col sm="12">
                {/* <PreviewCard>
                    <QuillComponentMinimal onChange={(e) =>setFormData({...formData, avantage: e.target.current.firstChild.innerHTML})} />
                </PreviewCard> */}
                <Label className="form-label" htmlFor="fv-subject">
                    Liste des Avantages
                </Label>
                <div className="form-group">
                    <div style={{ width: "100%", height: "100%" }}>
                        <div ref={quillRef} />
                    </div>
                </div>
            </Col>
            <Col sm="12">
                <Label className="form-label" htmlFor="fv-subject">
                    Description
                </Label>
                <PreviewCard>
                {" "}
                <Editor
                    licenseKey='gpl'
                    initialValue={offre.description}
                    // {...register('con', {
                    //     required: true,
                    //     })}

                        onChange={(e) =>setFormData({...formData, description: e.target.contentDocument.body.innerHTML})}

                    init={{
                    menubar: "file edit view format",
                    toolbar:
                        "undo redo | formatselect | " +
                        "bold italic | alignleft aligncenter " +
                        "alignright alignjustify | outdent indent",
                    }}
                />
                </PreviewCard>
            </Col>
            <Col md="12">
                <div className="form-group">
                <Button color="primary" size="lg">
                    Enregistrer
                </Button>
                <div></div>
                </div>
            </Col>
            </Row>
        </Form>
        </React.Fragment>
    );
    };
export default OffreForm;