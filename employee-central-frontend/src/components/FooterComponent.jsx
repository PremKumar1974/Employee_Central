import React from 'react'

const FooterComponent = () => {
  return (
   <footer className="bg-dark text-white text-center text-lg-start mt-auto fixed-bottom">
  <div className="text-center p-3 bg-secondary">
    © {new Date().getFullYear()} EMS Inc. | All Rights Reserved
  </div>
</footer>

  );
}

export default FooterComponent
