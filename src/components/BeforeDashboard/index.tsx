import React from 'react'

const BeforeDashboard: React.FC = () => {
  return (
    <div>
      <h2>Process Valve Solutions</h2>
      <p>Use the collections in the sidebar to update the site. Routine content does not need a code change.</p>
      <ul>
        <li>Catalogue: Product Families, Product Categories and Manufacturers.</li>
        <li>Content: Services, Case Studies and General Pages. Add and reorder sections in the Content tab.</li>
        <li>Site: Main navigation, Footer, Company details, Homepage and Redirects.</li>
        <li>Media holds photographs, datasheets and drawings. Enquiries holds quote requests.</li>
      </ul>
      <p>
        To change the design of every product page, edit <code>src/components/catalogue/ProductFamilyView.tsx</code>.
        Shared sections are rendered by <code>src/blocks/editorial/Component.tsx</code>. The public page shells are in{' '}
        <code>src/app/(frontend)</code>.
      </p>
    </div>
  )
}

export default BeforeDashboard
