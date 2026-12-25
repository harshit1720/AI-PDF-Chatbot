const uploadPDF = async (file) => {

    const formData = new FormData();

    formData.append('pdf', file);

    const response = await fetch('http://localhost:5000/api/pdf/upload', {
        method: 'POST',
        body: formData
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'PDF upload failed');
    }

    return data;
};

export default uploadPDF;