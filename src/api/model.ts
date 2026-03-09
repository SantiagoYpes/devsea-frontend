export interface RFQItem {
  RFQOutId: number
  RFQDate: string
  RFQDueDate: string
  CountryName: string
  ISOCode: string
  RequisitionId: number
  RequisitionNo: string
  ETA: string
  RequisitionDate: string
  VesselName: string
  Port: string
  ItemCount: number
  TypeofRequisition: string
  QuotationId: number | null
  RemainingDays: number
  QuotationbtnName: string
}