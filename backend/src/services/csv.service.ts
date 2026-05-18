import { ILeadDocument } from '../types/common';

export class CsvService {
  /**
   * Generates a standard CSV string from a list of Lead documents.
   * Properly escapes values to prevent CSV injection and syntax errors.
   */
  static generateLeadsCSV(leads: ILeadDocument[]): string {
    const headers = ['Name', 'Email', 'Status', 'Source', 'Owner Name', 'Owner Email', 'Created At'];
    
    const rows = leads.map((lead) => {
      const owner = lead.owner as any;
      const ownerName = owner && typeof owner === 'object' ? owner.name : 'N/A';
      const ownerEmail = owner && typeof owner === 'object' ? owner.email : 'N/A';
      const createdAt = lead.createdAt ? new Date(lead.createdAt).toISOString() : 'N/A';
      
      return [
        lead.name,
        lead.email,
        lead.status,
        lead.source,
        ownerName,
        ownerEmail,
        createdAt,
      ];
    });

    const escapeValue = (val: any): string => {
      if (val === null || val === undefined) return '';
      const str = String(val);
      // If the string contains double quotes, commas, or newlines, wrap it in double quotes and escape quotes
      if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };

    const csvContent = [
      headers.join(','),
      ...rows.map((row) => row.map(escapeValue).join(',')),
    ].join('\r\n');

    return csvContent;
  }
}
