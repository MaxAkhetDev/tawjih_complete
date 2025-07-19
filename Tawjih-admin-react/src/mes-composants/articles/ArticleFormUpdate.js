import React, { useEffect, useRef, useState } from "react";
import classNames from "classnames";
import { Row, Col,  Label, Form, Input } from "reactstrap";
import { useForm } from "react-hook-form";
import { Button, Icon, PreviewCard } from "../../components/Component";
import { useDispatch } from "react-redux";
import { updateArticle } from "../Slices/articleSlice";
import Swal from "sweetalert2";
import Dropzone from "react-dropzone";
import { Editor } from "@tinymce/tinymce-react";


const ArticleForm = ({ alter, article, id }) => {

    const {  reset, register, handleSubmit, formState: { errors } } = useForm();


    let x = JSON.parse(article.documents);
    x = x.filter(y=>y !== 'null')

    const [formData, setFormData] = useState({
        titre: article.titre,
        contenu: article.contenu,
        image_principale: [],
        documents: [],
        prevDocsKeep:x,
    });

    const [files, setFiles] = useState([]);

    const [file, setFile] = useState([]);

    const handleDropChange1 = (acceptedFiles, set) => {
        set(
            acceptedFiles.map((file) =>(
                Object.assign(file, {
                    preview: URL.createObjectURL(file),
                })
            )      
            )    
        )       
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
      };

    useEffect(() => {
        reset(formData)
        
    }, [formData]);

    const dispatch=useDispatch();

    const formDataFile = new FormData();

    // setTimeout(() => {
    //     setFormData({...formData, image_principale: null, documents: null})   
    //     setFile([])
    //     setFiles([]);
    //     // navigate('/ajouter_article');       
    // }, 100000);

    const onFormSubmit = (e) => {
        console.log(e);
        
        // let obj = {
        //     "titre":e.titre,
        //     "contenu":e.contenu,
        //     "image_principale":file[0],
        //     "documents":files,
        //     "user_id":1,
        // }        
        formDataFile.append('_method', 'PUT');
        formDataFile.append('titre', e.titre);
        if(e.prevDocsKeep.length > 0){
            e.prevDocsKeep.forEach(doc=>{
                formDataFile.append('prevDocsKeep[]',doc)

            })
        }else{
            formDataFile.append('prevDocsKeep[]',null)

        }
        if(file && file.length > 0 ){
            formDataFile.append('image_principale', file[0]);
        }
        if(files && files.length > 0){
            files.forEach(fichier=>{
                formDataFile.append('documents[]', fichier);
            })
        }
        
        formDataFile.append('user_id', 1);
        formDataFile.append('contenu', e.contenu);
        formDataFile.append('date_publication', article.date_publication);  
        // console.log(obj)
        let id = article.id
        dispatch(updateArticle({id,formDataFile}))
     
        Swal.fire({
            icon: "info",
            title: "Bon travail",
            text: "Votre article a été mis à jour",
            focusConfirm: false,
        });
    };

    const formClass = classNames({
        "form-validate": true,
        "is-alter": alter,
    });
   
    const onInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value}); 
    };

    const add=useRef(null);

    


    const clickDocKeepHandler = (e,y) => {
        e.preventDefault()
        let tK = formData.prevDocsKeep;
        tK.push(y);
        setFormData({...formData, prevDocsKeep:tK})
        console.log(tK);
        console.log(formData);       
    }

    
    const clickDocDeleteHandler = (e,y) => {
        let tD =formData.prevDocsKeep;
        e.preventDefault()
        let dd = tD.findIndex(e=>e==y)
        tD.splice(dd,1)
        console.log(tD);  
        setFormData({...formData, prevDocsKeep:tD})
     
    }
    let extension1='jpg';
    let extension2='png';
    let extension3='svg';
    let extension4='jepg';
    let extension5='pptx';

    return (
        <React.Fragment>
        <Form className={formClass} onSubmit={handleSubmit(onFormSubmit)}>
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
                <PreviewCard>
                {" "}
                <Editor
                    licenseKey='gpl'
                    initialValue={article.contenu}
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
                <h5>Image Principale : 
                    {/* (Si vous voulez garder Image Principale ci dessous, ne touchez pas la zone de lors dépot)4 */}
                </h5>
                <img className="m-1" width="250" height="250" src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${article.date_publication}/image_principale/${article.image_principale}`} alt={article.titre} />
                <h5>Documents : 
                    {/* (Si vous voulez garder ces Pièces Jointes ci dessous, ne touchez pas la zone de lors dépot) */}

                </h5>
                {x.map(y=>
                    <>
                        {/* <img className="m-1" width="250" height="250" src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${article.date_publication}/documents/${y}`} alt={article.titre} />
                        <Button className="m-3" color="success" size="lg" onClick={(e)=>clickDocKeepHandler(e,y)} ><Icon name="plus-round" ref={add} /></Button> */}
                        <Button className="m-3" color="danger" size="lg" onClick={(e)=>clickDocDeleteHandler(e,y)} ><Icon name="minus-round" ref={add} /></Button>
                        {   
                            y.endsWith(extension1) || y.endsWith(extension2) || y.endsWith(extension3) || y.endsWith(extension4) || y.endsWith(extension5)?(
                                <>

                                <img className="m-1" width="250" height="250" src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${article.date_publication}/documents/${y}`} alt={article.titre} />
                                {/* <Button className="m-3" color="success" size="lg" onClick={(e)=>clickDocKeepHandler(e,y)} ><Icon name="plus-round" ref={add} /></Button> */}
                                <br/>

                                </>
                            

                            ):(
                                <>
                                <div className="ratio ratio-21x9 m-6 " >

                                    {/* <img className="m-1" width="250" height="250" src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${articleInfo.date_publication}/documents/${y}`} alt={articleInfo.titre} /> */}

                                    <iframe
                                        // width="300"
                                        // height="250"
                                        // frameborder="4"
                                        className=""
                                        src={`${process.env.REACT_APP_BASE_URL}/storage/articles/${article.date_publication}/documents/${y}`}
                                        // allowFullScreen
                                    ></iframe>
                                
                                </div>
                                <br/><br/>
                                </>
                            )
                        }
                    </>
                )}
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
export default ArticleForm;