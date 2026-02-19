import { apiSlice } from "./apiSlice";

export interface PdfType {
    id: string;
    title: string;
    page_count: number | null;
}

export const pdfApi = apiSlice.injectEndpoints({
    endpoints: (builder) => ({
        uploadPdf: builder.mutation<PdfType, FormData>({
            query: (formData) => ({
                url: '/pdfs/',
                method: 'POST',
                body: formData,
            }),
            invalidatesTags: ['Pdfs'],
        }),
        getPdfs: builder.query<PdfType[], void>({
            query: () => '/pdfs/',
            providesTags: ['Pdfs'],
        }),
        getPdf: builder.query<PdfType, string>({
            query: (id) => `/pdfs/${id}`,
            providesTags: (_result, _error, id) => [{ type: 'Pdfs', id }],
        }),
        deletePdfPage: builder.mutation<PdfType, { pdfId: string; pageNumber: number }>({
            query: ({ pdfId, pageNumber }) => ({
                url: `/pdfs/${pdfId}/pages/${pageNumber}`,
                method: 'DELETE',
            }),
            invalidatesTags: (_result, _error, { pdfId }) => [{ type: 'Pdfs', id: pdfId }],
        }),
    }),
});

export const {
    useUploadPdfMutation,
    useGetPdfsQuery,
    useGetPdfQuery,
    useDeletePdfPageMutation,
} = pdfApi;
