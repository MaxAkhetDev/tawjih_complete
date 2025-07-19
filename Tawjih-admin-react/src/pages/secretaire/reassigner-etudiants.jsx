import React from "react";
import Head from "../../layout/head/Head";
import Content from "../../layout/content/Content";
import ReassignerEtudiants from "../../mes-composants/etudiants/ReassignerEtudiants";

export default function ReassignerEtudiantsPage() {
  return (
    <React.Fragment>
      <Head title="Réassigner Étudiants" />
      <Content>
        <ReassignerEtudiants />
      </Content>
    </React.Fragment>
  );
}
