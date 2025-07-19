import React from "react";
import { Route } from "react-router-dom";
import CopyDashboard from "../../pages/panel/copywriter/Index";
import CopyBlank from "../../pages/panel/copywriter/_Blank";
import CopyDocumentDrafts from "../../pages/panel/copywriter/DocumentDrafts";
import CopyDocumentEditor from "../../pages/panel/copywriter/DocumentEditor";
import CopyDocumentSaved from "../../pages/panel/copywriter/DocumentSaved";
import CopyHistory from "../../pages/panel/copywriter/History";
import CopyPricingPlans from "../../pages/panel/copywriter/PricingPlans";
import CopyProfile from "../../pages/panel/copywriter/Profile";
import CopyTemplates from "../../pages/panel/copywriter/Templates";
import CopyPayment from "../../pages/panel/copywriter/Payment";
import LayoutCopywriter from "../../layout/Index-copywriter";
import LayoutNoSidebar from "../../layout/Index-nosidebar";

const CopywriterRoutes = (
  <>
    <Route element={<LayoutCopywriter />}>
      <Route path="copywriter">
        <Route index element={<CopyDashboard />} />
        <Route path="blank" element={<CopyBlank />} />
        <Route path="document-drafts" element={<CopyDocumentDrafts />} />
        <Route path="document-editor" element={<CopyDocumentEditor />} />
        <Route path="document-saved" element={<CopyDocumentSaved />} />
        <Route path="history" element={<CopyHistory />} />
        <Route path="pricing-plans" element={<CopyPricingPlans />} />
        <Route path="profile" element={<CopyProfile />} />
        <Route path="templates" element={<CopyTemplates />} />
      </Route>
    </Route>
    <Route element={<LayoutNoSidebar />}>
      <Route path="copywriter/payment" element={<CopyPayment />} />
    </Route>
  </>
);

export default CopywriterRoutes;