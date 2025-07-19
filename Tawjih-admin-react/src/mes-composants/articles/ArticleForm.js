import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { Row, Col,  Label, Form, Input, UncontrolledAlert } from "reactstrap";
import { useForm } from "react-hook-form";
import { Button, Icon, PreviewCard } from "../../components/Component";
import { useDispatch, useSelector } from "react-redux";
import { addArticle } from "../Slices/articleSlice";
import Swal from "sweetalert2";
import Dropzone from "react-dropzone";
import { preventDefault } from "@fullcalendar/core/internal";
import { Editor } from "@tinymce/tinymce-react";
import { useNavigate } from "react-router";


const ArticleForm = ({ alter, id }) => {


    const {  reset, register, watch, handleSubmit, formState: { errors } } = useForm();
    const [formData, setFormData] = useState({
        titre: "",
        contenu: "",
        image_principale: [],
        documents: [],
    });
    const resetForm = () => {
        setFormData({
            titre: "",
            contenu: "",
            image_principale: [],
            documents: [],
        });
    };

    const [files, setFiles] = useState([]);
    const [file, setFile] = useState([]);
    const handleDropChange1 = (acceptedFiles, set) => {
        // let y = null;

        set(
            acceptedFiles.map((file) =>(
                Object.assign(file, {
                    preview: URL.createObjectURL(file),
                })

            )
            
            )
           
        )
        // acceptedFiles.map((file) =>(
        //     y=file
        // ))
        
        // setFormData({...formData, image_principale : y});    
        
      };
      const handleDropChange2 = (acceptedFiles, set) => {
        set(
            
            acceptedFiles.map((file) =>(
                Object.assign(file, {
                    preview: URL.createObjectURL(file),
                })

            )
            
            )
           
        )
        // acceptedFiles.map((file) =>(
        //     x.push(file.path)
        //     )
        
        // )        
        
        // setFormData({...formData,documents : x});    
        
      };
    const formulaire=useRef()
    // const contenu=useRef()

    useEffect(() => {
        reset(formData)
        console.log(formData);

    }, [formData]);
    const dispatch=useDispatch();
    const formDataFile = new FormData();
    setTimeout(() => {
        // setFormData({...formData, image_principale: null, documents: null})   
        // setFile([])
        // setFiles([]);
        // navigate('/ajouter_article');
        
    }, 100000);
    const onFormSubmit = (e) => {
        // console.log(e);
        // let x=[];
        // files.map(el=>
        //     x.push(el.path)
        // )
        let obj = {
            "titre":e.titre,
            "contenu":e.contenu,
            "image_principale":file[0],
            "documents":files,
            "user_id":1,
            // "con":e.con,
        }
        let date = Date.now()
        formDataFile.append('titre', e.titre);
        formDataFile.append('image_principale', file[0]);
        files.forEach(fichier=>{
            formDataFile.append('documents[]', fichier);
        })
        formDataFile.append('user_id', 1);
        formDataFile.append('contenu', e.contenu);
        formDataFile.append('date_publication', date);
        



// console.log(formDataFile.get('file'));

        
        console.log(obj)
        // console.log(formDataFile)
        // console.log(file)
        // console.log(files)
        dispatch(addArticle(formDataFile))
        // reset(formData)
        
        // formulaire.reset();
        Swal.fire({
            icon: "success",
            title: "Bon travail",
            text: "Votre article a été ajouté",
            focusConfirm: false,
        });
        resetForm();
        

    };
    const formClass = classNames({
        "form-validate": true,
        "is-alter": alter,
    });


      
    const onInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value}); 
    };

    return (
        <React.Fragment>
        <Form className={formClass} onSubmit={handleSubmit(onFormSubmit)} innerRef={formulaire}>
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
                    {...register('titre', { required: true })}
                    onChange={(e) => onInputChange(e)}
                    className="form-control" />
                    {errors.titre && <span className="invalid">Ce champs est obligatoire</span>}
                </div>
                </div>
            </Col>
            <Col sm="12">
                <PreviewCard>
                {" "}
                <Editor
                    licenseKey='gpl'
                    initialValue={formData.contenu}
                    // {...register('con', {
                    //     required: true,
                    //     })}

                        onChange={(e) =>setFormData({...formData, contenu: e.target.contentDocument.body.innerHTML})}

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
            <Col sm="12">
                <label className="form-label">Zone de dépôt de l'image principale (fichiers acceptés: .jpg, .png, .svg, jepg) </label>
                <Dropzone
                    onDrop={(acceptedFiles) => handleDropChange1(acceptedFiles, setFile)}
                    acceptedFiles={[".jpg", ".png", ".svg", ".jepg"]}
                    maxFiles={1}
                    // maxSize={}
                >
                    {({ getRootProps, getInputProps }) => (
                    <section>
                        <div {...getRootProps()} className="dropzone upload-zone dz-clickable">
                        <input {...getInputProps()} />
                        {file.length === 0 && (
                            <div className="dz-message">
                            <span className="dz-message-text">Glisser et déposer le fichier</span>
                            <span className="dz-message-or">ou</span>
                            <Button onClick={(e)=>e.preventDefault()} color="primary">SÉLECTIONNER</Button>
                            </div>
                        )}
                        {file.map((file) => (
                            <div
                            key={file.name}
                            className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
                            >
                            <div className="dz-image">
                                <img src={file.preview} alt="preview" />
                            </div>
                            </div>
                        ))}
                        </div>
                    </section>
                    )}
                </Dropzone>
            </Col>
            <Col sm="12">
                <label className="form-label">Zone de dépôt des pièces jointes (images, documents)</label>
                <Dropzone onDrop={(acceptedFiles) => handleDropChange2(acceptedFiles, setFiles)}>
                    {({ getRootProps, getInputProps }) => (
                    <section>
                        <div {...getRootProps()} className="dropzone upload-zone dz-clickable">
                        <input {...getInputProps()} />
                        {files.length === 0 && (
                            <div className="dz-message">
                            <span className="dz-message-text">Glisser et déposer le fichier</span>
                            <span className="dz-message-or">ou</span>
                            <Button onClick={(e)=>e.preventDefault()} color="primary">SÉLECTIONNER</Button>
                            </div>
                        )}
                        {files.map((doc) => (
                            <div
                            key={doc.name}
                            className="dz-preview dz-processing dz-image-preview dz-error dz-complete"
                            >
                            <div className="dz-image">
                                <img src={doc.preview} alt="preview" />
                            </div>
                            </div>
                        ))}
                        </div>
                    </section>
                    )}
                </Dropzone>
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
export default ArticleForm;