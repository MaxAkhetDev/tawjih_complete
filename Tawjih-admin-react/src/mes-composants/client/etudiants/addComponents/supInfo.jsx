import React, { useEffect, useRef, useState} from "react";
// import DatePicker from "react-datepicker";
// import Dropzone from "react-dropzone";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { Row, Col,  Button, Input } from "reactstrap";
import { getLoisirs } from "../../../Slices/loisirSlice";
import { RSelect } from "../../../../components/Component";
import makeAnimated from "react-select/animated";
import { getLangues } from "../../../Slices/langueSlice";
import { addSupinfo } from "../../../Slices/supinfoSlice";

const SupInfo = (props) => {
    const dispatch = useDispatch();
    const { dbLoisirs } = useSelector(st => st.loisir);
    const { dbLangues } = useSelector(st => st.langue);
    const { idEtud } = useSelector(st => st.etudiant);
    const { supinfo } = useSelector(st => st.supinfo);

    const { register, handleSubmit, formState: { errors, touchedFields, isSubmitted }, setValue } = useForm({
        defaultValues: {
            loisirs: [],
            langues: [],
            diplomes: [],
            loisir_personalise: [],
            langue_personalise: [],
            etudiant_id:idEtud
        }
    });

    const [selectedLoisirs, setSelectedLoisirs] = useState([]);
    const [selectedLangues, setSelectedLangues] = useState([]);
    const [diplomes, setDiplomes] = useState([]);
    const [prix, setPrix] = useState([]);
    // const [loisirs, setLoisir] = useState([]);
    // const [langues, setLangue] = useState([]);
    const animatedComponents = makeAnimated();

    const handleAddDiplome = () => {
        setDiplomes([...diplomes, { nom: "", domaine: "" }]);
    };
  
    const handleAddPrix = () => {
        setPrix([...prix, { nom: "", domaine: "" }]);
    };
    
    // const handleAddLoisir = () => {
    //     setLoisir([...loisirs, { nom: "" }]);
    // };
    // const handleAddLangue = () => {
    //     setLangue([...langues, { nom: "" }]);
    // };

    const handleDiplomeChange = (index, field, value) => {
        const updatedDiplomes = [...diplomes];
        updatedDiplomes[index][field] = value;
        setDiplomes(updatedDiplomes);
    };
  
    const handlePrixChange = (index, field, value) => {
        const updatedPprix = [...prix];
        updatedPprix[index][field] = value;
        setPrix(updatedPprix);
    };
    
    // const handleLoisirChange = (index, value) => {
    //     const updatedLoisir = [...loisirs];
    //     updatedLoisir[index]["nom"] = value;
    //     setLoisir(updatedLoisir);
    // };
    
    // const handleLangueChange = (index, value) => {
    //     const updatedLangue = [...langues];
    //     updatedLangue[index]["nom"] = value;
    //     setLangue(updatedLangue);
    // };

    const handleRemoveDiplome = (index) => {
        const updatedDiplomes = diplomes.filter((_, i) => i !== index);
        setDiplomes(updatedDiplomes);
    };
    
    const handleRemovePrix = (index) => {
        const updatedPprix = prix.filter((_, i) => i !== index);
        setPrix(updatedPprix);
    };
    
    // const handleRemoveLoisir = (index) => {
    //     const updatedLoisir = loisirs.filter((_, i) => i !== index);
    //     setLoisir(updatedLoisir);
    // };
    
    // const handleRemoveLangue = (index) => {
    //     const updatedLangue = langues.filter((_, i) => i !== index);
    //     setLangue(updatedLangue);
    // };

    const handleLoisirsChange = (selected) => {
        setSelectedLoisirs(selected);
    };

    const handleLanguesChange = (selected) => {
        setSelectedLangues(selected);
    };

    useEffect(() => {
        if (supinfo) {
            // Set form values
            Object.entries(supinfo).forEach(([key, value]) => {
                setValue(key, value || "", { shouldValidate: true, shouldDirty: true });
            });

            // Handle multi-select loisirs
            if (supinfo.loisirs && Array.isArray(supinfo.loisirs)) {
                const mappedLoisirs = supinfo.loisirs.map((item) => ({
                    value: item.loisir_id,
                    label: dbLoisirs.find(loisir => loisir.value === item.loisir_id)?.label || `Loisir ${item.loisir_id}`,
                }));
                setSelectedLoisirs(mappedLoisirs);
            }

            // Handle multi-select langues
            if (supinfo.langues && Array.isArray(supinfo.langues)) {
                const mappedLangues = supinfo.langues.map((item) => ({
                    value: item.langue_id,
                    label: dbLangues.find(langue => langue.value === item.langue_id)?.label || `Langue ${item.langue_id}`,
                }));
                setSelectedLangues(mappedLangues);
            }

            // Diplomes
            if (supinfo.diplomes && Array.isArray(supinfo.diplomes)) {
                setDiplomes(supinfo.diplomes);
            }

            // Prix
            if (supinfo.prix && Array.isArray(supinfo.prix)) {
                setPrix(supinfo.prix);
            }
        }
    }, [supinfo, dbLoisirs, dbLangues]);


    const onSubmit = async (data) => {

    //     // Check if any personalized loisir has empty 'nom' field
    //     const hasEmptyLoisir = loisirs.some(loisir => !loisir.nom);
    
    // // Check if any personalized langue has empty 'nom' field
    //     const hasEmptyLangue = langues.some(langue => !langue.nom);

        // if (hasEmptyLoisir || hasEmptyLangue) {
        // // Don't submit if there are empty personalized fields
        //     return;
        // }
        
        const formData = {
            ...data,
            diplomes: diplomes,
            prix: prix,
            loisirs: selectedLoisirs.map((loisir, i) => ({
                loisir_id: loisir.value,
                range_loisir: i + 1
            })),
            langues: selectedLangues.map((langue, i) => ({
                langue_id: langue.value,
                range_langue: i + 1
            })),
            // loisir_personalise: loisirs.map((loisir, i) => ({
            //     nom: loisir.nom,
            //     range_loisir: i + 1
            // })),
            // langue_personalise: langues.map((langue, i) => ({
            //     nom: langue.nom,
            //     range_langue: i + 1
            // })),
        };
        if (selectedLangues.length == 0 || selectedLoisirs.length == 0 ) {
            return;
        }
        console.log(formData, diplomes, prix);

        try {
            const result = await dispatch(addSupinfo(formData))
    
            // Optional: check for success/failure here
            if (addSupinfo.fulfilled.match(result)) {
                props.next(); // Move to next step only on success
            } else {
                console.error("Failed to save supinfo:", result.error);
            }
        } catch (err) {
            console.error("Dispatch error:", err);
        }
    };

    useEffect(() => {
        dispatch(getLoisirs());
        dispatch(getLangues());
    }, [dispatch]);

    return (
        <form className="content clearfix" onSubmit={handleSubmit(onSubmit)}>
            <Row className="gy-4">
                <h5>Loisirs et intérêt</h5>
                <Col sm={12}>
                    <div className="form-group">
                        <label className="form-label">Sélectionner en ordre vos intérêts et loisirs (Clubs souhaités)</label>
                        <RSelect
                            closeMenuOnSelect={false}
                            components={animatedComponents}
                            isMulti
                            options={dbLoisirs}
                            value={selectedLoisirs}
                            onChange={handleLoisirsChange}
                            />
                        {isSubmitted && selectedLoisirs.length === 0 && (
                            <span className="text-danger">Veuillez sélectionner au moins un loisir</span>
                        )}
                    </div>
                </Col>
                {/* <Col md="12" className="d-flex justify-content-between align-items-center mb-3">
                    <label className="form-label mb-0">
                        Avez-vous d'autre intérêts ?
                    </label>
                    <Button color="success" onClick={handleAddLoisir}>
                        Ajouter un intérêt
                    </Button>
                </Col> */}

                {/* {loisirs.map((loisir, index) => (
                    <React.Fragment key={index}>
                        <Col md="10">
                            <div className="form-group">
                                <label className="form-label">Nom d'intérêt</label>
                                <div className="form-control-wrap">
                                    <input
                                        type="text"
                                        className=" form-control"
                                        value={loisir.nom}
                                        onChange={(e) => handleLoisirChange(index, e.target.value)}
                                    />
                                    {isSubmitted && !loisir.nom && loisirs.length > 0 && (
                                        <span className="text-danger">Ce champ est obligatoire</span>
                                    )}
                                </div>
                            </div>
                        </Col>
                        <Col md="2" className="d-flex align-items-end">
                            <Button color="danger" onClick={() => handleRemoveLoisir(index)}>
                                Supprimer
                            </Button>
                        </Col>
                    </React.Fragment>
                ))} */}

                <h5>Langues</h5>

                <Col sm={12}>
                    <div className="form-group">
                        <label className="form-label">Sélectionner en ordre les langues que vous maîtrisés</label>
                        <RSelect
                            closeMenuOnSelect={false}
                            components={animatedComponents}
                            isMulti
                            options={dbLangues}
                            value={selectedLangues}
                            onChange={handleLanguesChange}
                        />
                        {isSubmitted &&  selectedLangues.length === 0 && (
                            <span className="text-danger">Veuillez sélectionner au moins une langue</span>
                        )}
                    </div>
                </Col>
                {/* <Col md="12" className="d-flex justify-content-between align-items-center mb-3">
                    <label className="form-label mb-0">
                        Maîtrisez-vouz d'autre langues ?
                    </label>
                    <Button color="success" onClick={handleAddLangue}>
                        Ajouter une langue
                    </Button>
                </Col>

                {langues.map((langue, index) => (
                    <React.Fragment key={index}>
                        <Col md="10">
                            <div className="form-group">
                                <label className="form-label">Nom du langue</label>
                                <div className="form-control-wrap">
                                    <input
                                        type="text"
                                        className=" form-control"
                                        value={langue.nom}
                                        onChange={(e) => handleLangueChange(index, e.target.value)}
                                    />
                                    {isSubmitted && !langue.nom && langues.length > 0 && (
                                        <span className="text-danger">Ce champ est obligatoire</span>
                                    )}
                                </div>
                            </div>
                        </Col>
                        <Col md="2" className="d-flex align-items-end">
                            <Button color="danger" onClick={() => handleRemoveLangue(index)}>
                                Supprimer
                            </Button>
                        </Col>
                    </React.Fragment>
                ))} */}

                <h5>Diplômes</h5>
                <Col md="12" className="d-flex justify-content-between align-items-center mb-3">
                    <label className="form-label mb-0">
                        Avez-vous des diplômes académiques ?
                    </label>
                    <Button color="success" onClick={handleAddDiplome}>
                        Ajouter un diplôme
                    </Button>
                </Col>

                {diplomes.map((diplome, index) => (
                    <React.Fragment key={index}>
                        <Col md="5">
                            <div className="form-group">
                                <label className="form-label">Nom du diplôme</label>
                                <div className="form-control-wrap">
                                    <input
                                        type="text"
                                        className=" form-control"
                                        value={diplome.nom}
                                        onChange={(e) => handleDiplomeChange(index, "nom", e.target.value)}
                                    />
                                    {isSubmitted && !diplome.nom && diplomes.length > 0 && (
                                        <span className="text-danger">Ce champ est obligatoire</span>
                                    )}
                                </div>
                            </div>
                        </Col>
                        <Col md="5">
                            <div className="form-group">
                                <label className="form-label">Domaine</label>
                                <div className="form-control-wrap">
                                    <input
                                        type="text"
                                        className=" form-control"
                                        value={diplome.domaine}
                                        onChange={(e) => handleDiplomeChange(index, "domaine", e.target.value)}
                                    />
                                    {isSubmitted && diplome.domaine=="" && diplomes.length > 0 && (
                                        <span className="text-danger">Ce champ est obligatoire</span>
                                    )}
                                </div>
                            </div>
                        </Col>
                        <Col md="2" className="d-flex align-items-end">
                            <Button color="danger" onClick={() => handleRemoveDiplome(index)}>
                                Supprimer
                            </Button>
                        </Col>
                    </React.Fragment>
                ))}

                <h5>Prix</h5>
                <Col md="12" className="d-flex justify-content-between align-items-center mb-3">
                    <label className="form-label mb-0">
                        Avez-vous obtenus des prix ?
                    </label>
                    <Button color="success" onClick={handleAddPrix}>
                        Ajouter un prix
                    </Button>
                </Col>

                {prix.map((pr, index) => (
                    <React.Fragment key={index}>
                        <Col md="5">
                            <div className="form-group">
                                <label className="form-label">Nom du prix</label>
                                <div className="form-control-wrap">
                                    <input
                                        type="text"
                                        className=" form-control"
                                        value={pr.nom}
                                        onChange={(e) => handlePrixChange(index, "nom", e.target.value)}
                                    />
                                    {isSubmitted && !pr.nom && prix.length > 0 && (
                                        <span className="text-danger">Ce champ est obligatoire</span>
                                    )}
                                </div>
                            </div>
                        </Col>
                        <Col md="5">
                            <div className="form-group">
                                <label className="form-label">Domaine</label>
                                <div className="form-control-wrap">
                                    <input
                                        type="text"
                                        className=" form-control"
                                        value={pr.domaine}
                                        onChange={(e) => handlePrixChange(index, "domaine", e.target.value)}
                                    />
                                    {isSubmitted && !pr.domaine && prix.length > 0 && (
                                        <span className="text-danger">Ce champ est obligatoire</span>
                                    )}
                                </div>
                            </div>
                        </Col>
                        <Col md="2" className="d-flex align-items-end">
                            <Button color="danger" onClick={() => handleRemovePrix(index)}>
                                Supprimer
                            </Button>
                        </Col>
                    </React.Fragment>
                ))}
        </Row>
    <div className="actions clearfix">
      <ul>
        <li>
          <Button color="primary" type="submit">
            Next
          </Button>
        </li>
        <li>
          <Button color="primary" onClick={props.prev}>
            Previous
          </Button>
        </li>
      </ul>
    </div>
  </form>
    );
};
  
export default SupInfo;