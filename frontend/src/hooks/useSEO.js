import { useEffect } from 'react';

export default function useSEO({ title, description }) {
  useEffect(() => {
    // Update Title
    if (title) {
      document.title = `${title} | TechShop ⚡`;
    } else {
      document.title = 'TechShop ⚡ – Premium Tech & Gadgets';
    }

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    
    if (description) {
      metaDesc.setAttribute('content', description);
    } else {
      metaDesc.setAttribute('content', 'TechShop is a premium e-commerce platform offering the latest and next-generation laptops, smartphones, gaming accessories, and smart devices.');
    }
  }, [title, description]);
}
