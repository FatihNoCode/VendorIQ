// VendorIQ - Vendor Management System
// Main application module

class VendorIQ {
  constructor() {
    this.vendors = [];
    this.contracts = [];
    this.invoices = [];
  }

  // Add a new vendor
  addVendor(vendor) {
    if (!vendor.id || !vendor.name) {
      throw new Error('Vendor must have id and name');
    }
    this.vendors.push(vendor);
    return vendor;
  }

  // Get vendor by ID
  getVendor(vendorId) {
    return this.vendors.find(v => v.id === vendorId);
  }

  // List all vendors
  listVendors() {
    return this.vendors;
  }

  // Update vendor information
  updateVendor(vendorId, updates) {
    const vendor = this.getVendor(vendorId);
    if (!vendor) {
      throw new Error(`Vendor with ID ${vendorId} not found`);
    }
    Object.assign(vendor, updates);
    return vendor;
  }

  // Remove vendor
  removeVendor(vendorId) {
    const index = this.vendors.findIndex(v => v.id === vendorId);
    if (index === -1) {
      throw new Error(`Vendor with ID ${vendorId} not found`);
    }
    return this.vendors.splice(index, 1);
  }

  // Add contract
  addContract(contract) {
    if (!contract.id || !contract.vendorId) {
      throw new Error('Contract must have id and vendorId');
    }
    this.contracts.push(contract);
    return contract;
  }

  // Get contract by ID
  getContract(contractId) {
    return this.contracts.find(c => c.id === contractId);
  }

  // List contracts by vendor
  listContractsByVendor(vendorId) {
    return this.contracts.filter(c => c.vendorId === vendorId);
  }

  // Add invoice
  addInvoice(invoice) {
    if (!invoice.id || !invoice.vendorId) {
      throw new Error('Invoice must have id and vendorId');
    }
    this.invoices.push(invoice);
    return invoice;
  }

  // Get invoice by ID
  getInvoice(invoiceId) {
    return this.invoices.find(i => i.id === invoiceId);
  }

  // List invoices by vendor
  listInvoicesByVendor(vendorId) {
    return this.invoices.filter(i => i.vendorId === vendorId);
  }
}

module.exports = VendorIQ;