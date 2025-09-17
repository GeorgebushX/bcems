// import React, { useState, useRef } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { Link, useNavigate } from "react-router-dom";
// import {
//   FaUser,
//   FaBuilding,
//   FaPhone,
//   FaEnvelope,
//   FaMapMarkerAlt,
//   FaCalendarAlt,
//   FaImage,
//   FaSave,
//   FaArrowLeft,
//   FaIdCard,
//   FaGlobe,
//   FaUserPlus,
//   FaCamera,
//   FaTimes,
//   FaCropAlt,
//   FaFolderOpen,
//   FaMobileAlt,
// } from "react-icons/fa";
// import styled from "styled-components";

// // Styled components for custom styling
// const Container = styled.div`
//   padding: 1rem;
//   background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
//   min-height: calc(100vh - 70px);

//   @media (min-width: 768px) {
//     padding: 2rem;
//   }
// `;

// const Card = styled.div`
//   border-radius: 15px;
//   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
//   overflow: hidden;
//   border: none;
//   background: white;
// `;

// const CardHeader = styled.div`
//   background: linear-gradient(135deg, #4061f5ff 0%, #aa6eeeff 100%);
//   color: white;
//   padding: 1rem;
//   text-align: center;
//   border-bottom: none;
//   position: relative;
//   overflow: hidden;

//   &::before {
//     content: "";
//     position: absolute;
//     top: -50%;
//     left: -50%;
//     width: 200%;
//     height: 200%;
//     background: radial-gradient(
//       circle,
//       rgba(255, 255, 255, 0.1) 0%,
//       rgba(255, 255, 255, 0) 70%
//     );
//     transform: rotate(30deg);
//   }

//   h2 {
//     margin: 0;
//     font-weight: 600;
//     font-size: 1.4rem;
//     display: flex;
//     align-items: center;
//     justify-content: center;
//     gap: 0.5rem;

//     @media (min-width: 768px) {
//       font-size: 1.8rem;
//     }
//   }
// `;

// const CardBody = styled.div`
//   padding: 1rem;
//   background-color: white;

//   @media (min-width: 768px) {
//     padding: 2rem;
//   }
// `;

// const FormGrid = styled.div`
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: 1rem;

//   @media (min-width: 992px) {
//     grid-template-columns: 1fr 1fr;
//     gap: 1.5rem;
//   }
// `;

// const PhotoSection = styled.div`
//   grid-column: 1 / -1;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   flex-direction: column;
//   margin-bottom: 1rem;

//   @media (min-width: 768px) {
//     margin-bottom: 1.5rem;
//   }
// `;

// const FormGroup = styled.div`
//   margin-bottom: 1rem;
//   position: relative;

//   @media (min-width: 768px) {
//     margin-bottom: 1.5rem;
//   }

//   label {
//     font-weight: 500;
//     color: #495057;
//     margin-bottom: 0.5rem;
//     display: flex;
//     align-items: center;
//     gap: 0.5rem;
//     font-size: 0.9rem;

//     @media (min-width: 768px) {
//       font-size: 1rem;
//     }

//     &.required-field::after {
//       content: "*";
//       color: #e74c3c;
//       margin-left: 4px;
//     }
//   }

//   .form-control {
//     border-radius: 8px;
//     padding: 0.5rem 1rem;
//     border: 1px solid #ced4da;
//     transition: all 0.3s;
//     background-color: #f8f9fa;
//     font-size: 0.9rem;
//     width: 100%;

//     @media (min-width: 768px) {
//       padding: 0.75rem 1rem;
//       font-size: 1rem;
//     }

//     &:focus {
//       border-color: #667eea;
//       box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
//       background-color: white;
//     }
//   }

//   select.form-control {
//     appearance: none;
//     background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
//     background-repeat: no-repeat;
//     background-position: right 0.75rem center;
//     background-size: 1em;
//   }
// `;

// const PhotoPreviewContainer = styled.div`
//   position: relative;
//   margin-bottom: 1.5rem;
// `;

// const PhotoPreview = styled.div`
//   width: 150px;
//   height: 150px;
//   border-radius: 50%;
//   background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   overflow: hidden;
//   margin: 0 auto;
//   border: 5px solid white;
//   box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
//   position: relative;
//   transition: all 0.3s;

//   @media (min-width: 768px) {
//     width: 180px;
//     height: 180px;
//   }

//   &:hover {
//     transform: scale(1.05);
//   }

//   img {
//     width: 100%;
//     height: 100%;
//     object-fit: cover;
//   }

//   .default-icon {
//     font-size: 3.5rem;
//     color: #adb5bd;

//     @media (min-width: 768px) {
//       font-size: 4.5rem;
//     }
//   }
// `;

// const PhotoOverlay = styled.div`
//   position: absolute;
//   top: 0;
//   left: 0;
//   right: 0;
//   bottom: 0;
//   background: rgba(0, 0, 0, 0.5);
//   border-radius: 50%;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   opacity: 0;
//   transition: opacity 0.3s;
//   cursor: pointer;

//   ${PhotoPreview}:hover & {
//     opacity: 1;
//   }
// `;

// const PhotoUploadOptions = styled.div`
//   display: flex;
//   flex-direction: column;
//   gap: 1rem;
//   width: 100%;
//   max-width: 400px;
//   margin-top: 1rem;

//   @media (min-width: 768px) {
//     flex-direction: row;
//     justify-content: center;
//   }
// `;

// const PhotoUploadButton = styled.label`
//   background: ${(props) =>
//     props.primary
//       ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//       : "linear-gradient(135deg, #5cb85c 0%, #449d44 100%)"};
//   border: none;
//   color: white;
//   padding: 0.8rem 1.5rem;
//   border-radius: 50px;
//   font-weight: 500;
//   transition: all 0.3s;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 0.5rem;
//   cursor: pointer;
//   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//   font-size: 0.9rem;
//   text-align: center;
//   flex: 1;

//   @media (min-width: 768px) {
//     padding: 0.8rem 1.5rem;
//     font-size: 1rem;
//     flex: none;
//     min-width: 180px;
//   }

//   &:hover {
//     transform: translateY(-2px);
//     box-shadow: 0 7px 14px rgba(102, 126, 234, 0.3);
//   }

//   input {
//     display: none;
//   }
// `;

// const ActionButtons = styled.div`
//   display: grid;
//   grid-template-columns: 1fr;
//   gap: 1rem;
//   margin-top: 1.5rem;
//   grid-column: 1 / -1;

//   @media (min-width: 576px) {
//     grid-template-columns: 1fr 1fr;
//   }

//   @media (min-width: 768px) {
//     display: flex;
//     justify-content: center;
//     gap: 1.5rem;
//     margin-top: 2rem;
//   }
// `;

// const PrimaryButton = styled.button`
//   background: linear-gradient(135deg, #2ecc71, #27ae60);
//   border: none;
//   color: white;
//   padding: 0.75rem;
//   border-radius: 50px;
//   font-weight: 600;
//   transition: all 0.3s;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 0.5rem;
//   width: 100%;
//   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//   text-transform: uppercase;
//   letter-spacing: 0.5px;
//   font-size: 0.8rem;

//   @media (min-width: 768px) {
//     padding: 0.75rem 2rem;
//     min-width: 180px;
//     font-size: 1rem;
//   }

//   &:hover {
//     transform: translateY(-3px);
//     box-shadow: 0 7px 14px rgba(46, 204, 113, 0.3);
//   }

//   &:active {
//     transform: translateY(1px);
//   }

//   &:disabled {
//     opacity: 0.7;
//     cursor: not-allowed;
//     transform: none;
//     box-shadow: none;
//   }
// `;

// const SecondaryButton = styled(Link)`
//   background: linear-gradient(135deg, #95a5a6, #7f8c8d);
//   border: none;
//   color: white;
//   padding: 0.75rem;
//   border-radius: 50px;
//   font-weight: 600;
//   transition: all 0.3s;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   gap: 0.5rem;
//   text-decoration: none;
//   width: 100%;
//   box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
//   text-transform: uppercase;
//   letter-spacing: 0.5px;
//   font-size: 0.8rem;

//   @media (min-width: 768px) {
//     padding: 0.75rem 2rem;
//     min-width: 180px;
//     font-size: 1rem;
//   }

//   &:hover {
//     transform: translateY(-3px);
//     box-shadow: 0 7px 14px rgba(149, 165, 166, 0.3);
//     color: white;
//   }

//   &:active {
//     transform: translateY(1px);
//   }
// `;

// const FormSectionTitle = styled.h5`
//   color: #667eea;
//   margin-bottom: 1rem;
//   padding-bottom: 0.5rem;
//   border-bottom: 2px solid #f1f1f1;
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;
//   font-size: 1rem;

//   @media (min-width: 768px) {
//     font-size: 1.1rem;
//   }
// `;

// const PhotoGuidelines = styled.div`
//   background: #f8f9fa;
//   border-radius: 8px;
//   padding: 1rem;
//   margin-top: 1rem;
//   border-left: 4px solid #667eea;
//   max-width: 500px;

//   h6 {
//     color: #495057;
//     margin-bottom: 0.5rem;
//     display: flex;
//     align-items: center;
//     gap: 0.5rem;
//   }

//   ul {
//     margin: 0;
//     padding-left: 1.2rem;
//     color: #6c757d;
//     font-size: 0.85rem;

//     li {
//       margin-bottom: 0.3rem;
//     }
//   }
// `;

// const ImageCropModal = styled.div`
//   position: fixed;
//   top: 0;
//   left: 0;
//   right: 0;
//   bottom: 0;
//   background: rgba(0, 0, 0, 0.8);
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   z-index: 1000;
//   padding: 1rem;
// `;

// const CropContainer = styled.div`
//   background: white;
//   border-radius: 12px;
//   padding: 1.5rem;
//   max-width: 90%;
//   max-height: 90%;
//   width: 500px;
//   position: relative;
// `;

// const CropActions = styled.div`
//   display: flex;
//   justify-content: center;
//   gap: 1rem;
//   margin-top: 1.5rem;
// `;

// const CropButton = styled.button`
//   background: ${(props) =>
//     props.primary
//       ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
//       : "#6c757d"};
//   border: none;
//   color: white;
//   padding: 0.6rem 1.5rem;
//   border-radius: 50px;
//   font-weight: 500;
//   display: flex;
//   align-items: center;
//   gap: 0.5rem;
//   cursor: pointer;

//   &:hover {
//     opacity: 0.9;
//   }
// `;

// const CropArea = styled.div`
//   width: 100%;
//   height: 300px;
//   background: #f8f9fa;
//   border: 2px dashed #667eea;
//   border-radius: 8px;
//   overflow: hidden;
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   margin: 1rem 0;

//   img {
//     max-width: 100%;
//     max-height: 100%;
//   }
// `;

// const AddClient = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({
//     name: "",
//     contactPerson: "",
//     gender: "",
//     email: "",
//     phone: "",
//     alternatePhone: "",
//     address: "",
//     permanentAddress: "",
//     nationality: "",
//     organizationName: "",
//     contactPersonPhone: "",
//     contactPersonAddress: "",
//     startdate: "",
//     photo: null,
//   });

//   const [previewImage, setPreviewImage] = useState(null);
//   const [originalImage, setOriginalImage] = useState(null);
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [showCropModal, setShowCropModal] = useState(false);
//   const cameraInputRef = useRef(null);
//   const albumInputRef = useRef(null);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const processSelectedImage = (file) => {
//     if (file) {
//       // Check if file is an image
//       if (!file.type.match("image.*")) {
//         toast.error("Please select an image file");
//         return;
//       }

//       // Check file size (max 5MB)
//       if (file.size > 5 * 1024 * 1024) {
//         toast.error("Image size should be less than 5MB");
//         return;
//       }

//       const reader = new FileReader();
//       reader.onloadend = () => {
//         setOriginalImage(reader.result);
//         setShowCropModal(true);
//       };
//       reader.readAsDataURL(file);
//     }
//   };

//   const handleCameraCapture = (e) => {
//     processSelectedImage(e.target.files[0]);
//   };

//   const handleAlbumSelect = (e) => {
//     processSelectedImage(e.target.files[0]);
//   };

//   const handleCropComplete = () => {
//     // In a real implementation, you would use a proper cropping library
//     // For this example, we'll just use the original image
//     setFormData((prev) => ({
//       ...prev,
//       photo: dataURLtoFile(originalImage, "client-photo.jpg"),
//     }));
//     setPreviewImage(originalImage);
//     setShowCropModal(false);
//     toast.success(
//       "Photo uploaded successfully! Make sure the face is clearly visible."
//     );
//   };

//   const dataURLtoFile = (dataurl, filename) => {
//     const arr = dataurl.split(",");
//     const mime = arr[0].match(/:(.*?);/)[1];
//     const bstr = atob(arr[1]);
//     let n = bstr.length;
//     const u8arr = new Uint8Array(n);

//     while (n--) {
//       u8arr[n] = bstr.charCodeAt(n);
//     }

//     return new File([u8arr], filename, { type: mime });
//   };

//   const validateForm = () => {
//     // Strict Gmail-only email validation
//     const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
//     const phoneRegex = /^[0-9]{10}$/;

//     if (!formData.name.trim()) {
//       toast.error("Please enter client name");
//       return false;
//     }

//     if (!emailRegex.test(formData.email)) {
//       toast.error(
//         "Please enter a valid Gmail address (e.g., example@gmail.com)."
//       );
//       return false;
//     }

//     if (!phoneRegex.test(formData.phone)) {
//       toast.error("Please enter a valid 10-digit phone number.");
//       return false;
//     }

//     if (formData.alternatePhone && !phoneRegex.test(formData.alternatePhone)) {
//       toast.error("Alternate phone must be 10 digits.");
//       return false;
//     }

//     if (
//       formData.contactPersonPhone &&
//       !phoneRegex.test(formData.contactPersonPhone)
//     ) {
//       toast.error("Contact person phone must be 10 digits.");
//       return false;
//     }

//     if (!formData.photo) {
//       toast.error("Please upload a client photo");
//       return false;
//     }

//     return true;
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!validateForm()) return;
//     setIsSubmitting(true);

//     const form = new FormData();
//     for (const key in formData) {
//       if (formData[key] !== null && formData[key] !== "") {
//         form.append(key, formData[key]);
//       }
//     }

//     try {
//       const response = await axios.post(
//         "https://bulding-constraction-employee-management.onrender.com/api/clients",
//         form,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("token")}`,
//             "Content-Type": "multipart/form-data",
//           },
//         }
//       );

//       if (response.data.success) {
//         toast.success("Client added successfully!");
//         setFormData({
//           name: "",
//           contactPerson: "",
//           gender: "",
//           email: "",
//           phone: "",
//           alternatePhone: "",
//           address: "",
//           permanentAddress: "",
//           nationality: "",
//           organizationName: "",
//           contactPersonPhone: "",
//           contactPersonAddress: "",
//           startdate: "",
//           photo: null,
//         });
//         setPreviewImage(null);
//         navigate("/engineer-dashboard/clients");
//       } else {
//         toast.error("Failed to add client.");
//       }
//     } catch (error) {
//       toast.error("Error: " + (error.response?.data?.message || error.message));
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   const triggerCameraInput = () => {
//     cameraInputRef.current.click();
//   };

//   const triggerAlbumInput = () => {
//     albumInputRef.current.click();
//   };

//   return (
//     <Container>
//       {showCropModal && (
//         <ImageCropModal>
//           <CropContainer>
//             <h4>Crop Your Photo</h4>
//             <p>Adjust the crop area to focus on the face</p>

//             <CropArea>
//               <img src={originalImage} alt="Crop preview" />
//             </CropArea>

//             <PhotoGuidelines>
//               <h6>
//                 <FaCamera /> Photo Guidelines
//               </h6>
//               <ul>
//                 <li>Face should be clearly visible</li>
//                 <li>Ensure good lighting</li>
//                 <li>Look directly at the camera</li>
//                 <li>No hats or sunglasses</li>
//               </ul>
//             </PhotoGuidelines>

//             <CropActions>
//               <CropButton onClick={() => setShowCropModal(false)}>
//                 <FaTimes /> Cancel
//               </CropButton>
//               <CropButton primary onClick={handleCropComplete}>
//                 <FaCropAlt /> Apply Crop
//               </CropButton>
//             </CropActions>
//           </CropContainer>
//         </ImageCropModal>
//       )}

//       <div className="row justify-content-center">
//         <div className="col-12 col-lg-10">
//           <Card>
//             <CardHeader>
//               <h2>
//                 <FaUserPlus /> Add New Client
//               </h2>
//             </CardHeader>
//             <CardBody>
//               <form onSubmit={handleSubmit} encType="multipart/form-data">
//                 <PhotoSection>
//                   <PhotoPreviewContainer>
//                     <PhotoPreview onClick={triggerAlbumInput}>
//                       {previewImage ? (
//                         <img src={previewImage} alt="Client Preview" />
//                       ) : (
//                         <div
//                           style={{
//                             width: "100%",
//                             height: "100%",
//                             display: "flex",
//                             alignItems: "center",
//                             justifyContent: "center",
//                             backgroundColor: "#f0f2f5",
//                             color: "#667eea",
//                           }}
//                         >
//                           <FaUser className="default-icon" />
//                         </div>
//                       )}
//                       <PhotoOverlay>
//                         <FaCamera size={24} color="white" />
//                       </PhotoOverlay>
//                     </PhotoPreview>
//                   </PhotoPreviewContainer>

//                   <PhotoUploadOptions>
//                     <PhotoUploadButton primary onClick={triggerCameraInput}>
//                       <FaCamera /> Take Photo
//                       <input
//                         type="file"
//                         accept="image/*"
//                         onChange={handleCameraCapture}
//                         ref={cameraInputRef}
//                         capture="user"
//                       />
//                     </PhotoUploadButton>

//                     <PhotoUploadButton onClick={triggerAlbumInput}>
//                       <FaFolderOpen /> Choose from Album
//                       <input
//                         type="file"
//                         accept="image/*"
//                         onChange={handleAlbumSelect}
//                         ref={albumInputRef}
//                       />
//                     </PhotoUploadButton>
//                   </PhotoUploadOptions>

//                   <PhotoGuidelines>
//                     <h6>
//                       <FaCamera /> Photo Guidelines
//                     </h6>
//                     <ul>
//                       <li>Use a clear photo with face visible</li>
//                       <li>Recent photos are preferred</li>
//                       <li>Neutral background recommended</li>
//                       <li>No filters or heavy editing</li>
//                       <li>You can crop after selection</li>
//                     </ul>
//                   </PhotoGuidelines>
//                 </PhotoSection>

//                 <FormGrid>
//                   <div>
//                     <FormSectionTitle>
//                       <FaIdCard /> Personal Details
//                     </FormSectionTitle>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaUser /> Full Name
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="name"
//                         value={formData.name}
//                         onChange={handleChange}
//                         required
//                       />
//                     </FormGroup>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaUser /> Gender
//                       </label>
//                       <select
//                         className="form-control"
//                         name="gender"
//                         value={formData.gender}
//                         onChange={handleChange}
//                         required
//                       >
//                         <option value="">-- Select Gender --</option>
//                         <option value="Male">Male</option>
//                         <option value="Female">Female</option>
//                         <option value="Other">Other</option>
//                       </select>
//                     </FormGroup>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaEnvelope /> Email
//                       </label>
//                       <input
//                         type="email"
//                         className="form-control"
//                         name="email"
//                         value={formData.email}
//                         onChange={handleChange}
//                         required
//                         placeholder="example@gmail.com"
//                       />
//                     </FormGroup>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaPhone /> Phone
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="phone"
//                         value={formData.phone}
//                         onChange={handleChange}
//                         required
//                         maxLength="10"
//                         pattern="[0-9]{10}"
//                         placeholder="10-digit number"
//                       />
//                     </FormGroup>

//                     <FormGroup>
//                       <label>
//                         <FaPhone /> Alternate Phone
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="alternatePhone"
//                         value={formData.alternatePhone}
//                         onChange={handleChange}
//                         maxLength="10"
//                         pattern="[0-9]{10}"
//                         placeholder="Optional"
//                       />
//                     </FormGroup>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaGlobe /> Nationality
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="nationality"
//                         value={formData.nationality}
//                         onChange={handleChange}
//                         required
//                       />
//                     </FormGroup>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaCalendarAlt /> Start Date
//                       </label>
//                       <input
//                         type="date"
//                         className="form-control"
//                         name="startdate"
//                         value={formData.startdate}
//                         onChange={handleChange}
//                         min={new Date().toISOString().split("T")[0]}
//                         required
//                       />
//                     </FormGroup>
//                   </div>

//                   <div>
//                     <FormSectionTitle>
//                       <FaMapMarkerAlt /> Address
//                     </FormSectionTitle>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaMapMarkerAlt /> Current Address
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="address"
//                         value={formData.address}
//                         onChange={handleChange}
//                         required
//                       />
//                     </FormGroup>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaMapMarkerAlt /> Permanent Address
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="permanentAddress"
//                         value={formData.permanentAddress}
//                         onChange={handleChange}
//                         required
//                       />
//                     </FormGroup>

//                     <FormSectionTitle>
//                       <FaUser /> Contact Person
//                     </FormSectionTitle>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaUser /> Contact Person Name
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="contactPerson"
//                         value={formData.contactPerson}
//                         onChange={handleChange}
//                         required
//                       />
//                     </FormGroup>

//                     <FormGroup>
//                       <label>
//                         <FaPhone /> Contact Person Phone
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="contactPersonPhone"
//                         value={formData.contactPersonPhone}
//                         onChange={handleChange}
//                         maxLength="10"
//                         pattern="[0-9]{10}"
//                         placeholder="Optional"
//                       />
//                     </FormGroup>

//                     <FormGroup>
//                       <label>
//                         <FaMapMarkerAlt /> Contact Person Address
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="contactPersonAddress"
//                         value={formData.contactPersonAddress}
//                         onChange={handleChange}
//                         placeholder="Optional"
//                       />
//                     </FormGroup>

//                     <FormSectionTitle>
//                       <FaBuilding /> Organization
//                     </FormSectionTitle>

//                     <FormGroup>
//                       <label className="required-field">
//                         <FaBuilding /> Organization Name
//                       </label>
//                       <input
//                         type="text"
//                         className="form-control"
//                         name="organizationName"
//                         value={formData.organizationName}
//                         onChange={handleChange}
//                         required
//                       />
//                     </FormGroup>
//                   </div>
//                 </FormGrid>

//                 <ActionButtons>
//                   <SecondaryButton to="/engineer-dashboard/clients">
//                     <FaArrowLeft /> Back
//                   </SecondaryButton>
//                   <PrimaryButton type="submit" disabled={isSubmitting}>
//                     <FaSave /> {isSubmitting ? "Saving..." : "Add Client"}
//                   </PrimaryButton>
//                 </ActionButtons>
//               </form>
//             </CardBody>
//           </Card>
//         </div>
//       </div>
//     </Container>
//   );
// };

// export default AddClient;

import React, { useState, useRef } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBuilding,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaImage,
  FaSave,
  FaArrowLeft,
  FaIdCard,
  FaGlobe,
  FaUserPlus,
  FaCamera,
  FaTimes,
  FaCropAlt,
  FaFolderOpen,
  FaMobileAlt,
  FaRedo,
} from "react-icons/fa";
import styled from "styled-components";

// Styled components for custom styling
const Container = styled.div`
  padding: 1rem;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  min-height: calc(100vh - 70px);

  @media (min-width: 768px) {
    padding: 2rem;
  }
`;

const Card = styled.div`
  border-radius: 15px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  border: none;
  background: white;
`;

const CardHeader = styled.div`
  background: linear-gradient(135deg, #4061f5ff 0%, #aa6eeeff 100%);
  color: white;
  padding: 1rem;
  text-align: center;
  border-bottom: none;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    top: -50%;
    left: -50%;
    width: 200%;
    height: 200%;
    background: radial-gradient(
      circle,
      rgba(255, 255, 255, 0.1) 0%,
      rgba(255, 255, 255, 0) 70%
    );
    transform: rotate(30deg);
  }

  h2 {
    margin: 0;
    font-weight: 600;
    font-size: 1.4rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;

    @media (min-width: 768px) {
      font-size: 1.8rem;
    }
  }
`;

const CardBody = styled.div`
  padding: 1rem;
  background-color: white;

  @media (min-width: 768px) {
    padding: 2rem;
  }
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;

  @media (min-width: 992px) {
    grid-template-columns: 1fr 1fr;
    gap: 1.5rem;
  }
`;

const PhotoSection = styled.div`
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  margin-bottom: 1rem;

  @media (min-width: 768px) {
    margin-bottom: 1.5rem;
  }
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
  position: relative;

  @media (min-width: 768px) {
    margin-bottom: 1.5rem;
  }

  label {
    font-weight: 500;
    color: #495057;
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    font-size: 0.9rem;

    @media (min-width: 768px) {
      font-size: 1rem;
    }

    &.required-field::after {
      content: "*";
      color: #e74c3c;
      margin-left: 4px;
    }
  }

  .form-control {
    border-radius: 8px;
    padding: 0.5rem 1rem;
    border: 1px solid #ced4da;
    transition: all 0.3s;
    background-color: #f8f9fa;
    font-size: 0.9rem;
    width: 100%;

    @media (min-width: 768px) {
      padding: 0.75rem 1rem;
      font-size: 1rem;
    }

    &:focus {
      border-color: #667eea;
      box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
      background-color: white;
    }
  }

  select.form-control {
    appearance: none;
    background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
    background-repeat: no-repeat;
    background-position: right 0.75rem center;
    background-size: 1em;
  }
`;

const PhotoPreviewContainer = styled.div`
  position: relative;
  margin-bottom: 1.5rem;
`;

const PhotoPreview = styled.div`
  width: 150px;
  height: 150px;
  border-radius: 50%;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  margin: 0 auto;
  border: 5px solid white;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  position: relative;
  transition: all 0.3s;

  @media (min-width: 768px) {
    width: 180px;
    height: 180px;
  }

  &:hover {
    transform: scale(1.05);
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .default-icon {
    font-size: 3.5rem;
    color: #adb5bd;

    @media (min-width: 768px) {
      font-size: 4.5rem;
    }
  }
`;

const PhotoOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: opacity 0.3s;
  cursor: pointer;

  ${PhotoPreview}:hover & {
    opacity: 1;
  }
`;

const PhotoUploadOptions = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  width: 100%;
  max-width: 400px;
  margin-top: 1rem;

  @media (min-width: 768px) {
    flex-direction: row;
    justify-content: center;
  }
`;

const PhotoUploadButton = styled.label`
  background: ${(props) =>
    props.primary
      ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      : "linear-gradient(135deg, #5cb85c 0%, #449d44 100%)"};
  border: none;
  color: white;
  padding: 0.8rem 1.5rem;
  border-radius: 50px;
  font-weight: 500;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  cursor: pointer;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  font-size: 0.9rem;
  text-align: center;
  flex: 1;

  @media (min-width: 768px) {
    padding: 0.8rem 1.5rem;
    font-size: 1rem;
    flex: none;
    min-width: 180px;
  }

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 7px 14px rgba(102, 126, 234, 0.3);
  }

  input {
    display: none;
  }
`;

const ActionButtons = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-top: 1.5rem;
  grid-column: 1 / -1;

  @media (min-width: 576px) {
    grid-template-columns: 1fr 1fr;
  }

  @media (min-width: 768px) {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    margin-top: 2rem;
  }
`;

const PrimaryButton = styled.button`
  background: linear-gradient(135deg, #2ecc71, #27ae60);
  border: none;
  color: white;
  padding: 0.75rem;
  border-radius: 50px;
  font-weight: 600;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 0.8rem;

  @media (min-width: 768px) {
    padding: 0.75rem 2rem;
    min-width: 180px;
    font-size: 1rem;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 7px 14px rgba(46, 204, 113, 0.3);
  }

  &:active {
    transform: translateY(1px);
  }

  &:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }
`;

const SecondaryButton = styled(Link)`
  background: linear-gradient(135deg, #95a5a6, #7f8c8d);
  border: none;
  color: white;
  padding: 0.75rem;
  border-radius: 50px;
  font-weight: 600;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  text-decoration: none;
  width: 100%;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  text-transform: uppercase;
  letter-spacing: 0.5px;
  font-size: 0.8rem;

  @media (min-width: 768px) {
    padding: 0.75rem 2rem;
    min-width: 180px;
    font-size: 1rem;
  }

  &:hover {
    transform: translateY(-3px);
    box-shadow: 0 7px 14px rgba(149, 165, 166, 0.3);
    color: white;
  }

  &:active {
    transform: translateY(1px);
  }
`;

const FormSectionTitle = styled.h5`
  color: #667eea;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #f1f1f1;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;

  @media (min-width: 768px) {
    font-size: 1.1rem;
  }
`;

const PhotoGuidelines = styled.div`
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
  margin-top: 1rem;
  border-left: 4px solid #667eea;
  max-width: 500px;

  h6 {
    color: #495057;
    margin-bottom: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }

  ul {
    margin: 0;
    padding-left: 1.2rem;
    color: #6c757d;
    font-size: 0.85rem;

    li {
      margin-bottom: 0.3rem;
    }
  }
`;

const ImageCropModal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.8);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 1rem;
`;

const CropContainer = styled.div`
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  max-width: 90%;
  max-height: 90%;
  width: 500px;
  position: relative;
`;

const CropActions = styled.div`
  display: flex;
  justify-content: center;
  gap: 1rem;
  margin-top: 1.5rem;
`;

const CropButton = styled.button`
  background: ${(props) =>
    props.primary
      ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)"
      : "#6c757d"};
  border: none;
  color: white;
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;

  &:hover {
    opacity: 0.9;
  }
`;

const CropArea = styled.div`
  width: 100%;
  height: 300px;
  background: #f8f9fa;
  border: 2px dashed #667eea;
  border-radius: 8px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 1rem 0;

  img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }
`;

const ResetCropButton = styled.button`
  background: #f39c12;
  border: none;
  color: white;
  padding: 0.6rem 1.5rem;
  border-radius: 50px;
  font-weight: 500;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  margin-left: auto;
  margin-right: auto;
  margin-top: 1rem;

  &:hover {
    background: #e67e22;
  }
`;

const AddClient = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    contactPerson: "",
    gender: "",
    email: "",
    phone: "",
    alternatePhone: "",
    address: "",
    permanentAddress: "",
    nationality: "",
    organizationName: "",
    contactPersonPhone: "",
    contactPersonAddress: "",
    startdate: "",
    photo: null,
  });

  const [previewImage, setPreviewImage] = useState(null);
  const [originalImage, setOriginalImage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showCropModal, setShowCropModal] = useState(false);
  const [cropData, setCropData] = useState({
    x: 0,
    y: 0,
    width: 200,
    height: 200,
  });
  const cameraInputRef = useRef(null);
  const albumInputRef = useRef(null);
  const imageRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const processSelectedImage = (file) => {
    if (file) {
      // Check if file is an image
      if (!file.type.match("image.*")) {
        toast.error("Please select an image file");
        return;
      }

      // Check file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        toast.error("Image size should be less than 5MB");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setOriginalImage(reader.result);
        setCropData({ x: 0, y: 0, width: 200, height: 200 });
        setShowCropModal(true);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleCameraCapture = (e) => {
    processSelectedImage(e.target.files[0]);
  };

  const handleAlbumSelect = (e) => {
    processSelectedImage(e.target.files[0]);
  };

  const handleCropComplete = () => {
    if (!originalImage) {
      toast.error("No image to crop");
      return;
    }

    try {
      // Create a canvas to crop the image
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const image = new Image();

      image.onload = () => {
        // Set canvas dimensions to the crop area
        canvas.width = cropData.width;
        canvas.height = cropData.height;

        // Draw the cropped image on the canvas
        ctx.drawImage(
          image,
          cropData.x,
          cropData.y,
          cropData.width,
          cropData.height,
          0,
          0,
          cropData.width,
          cropData.height
        );

        // Convert canvas to blob and create a file
        canvas.toBlob(
          (blob) => {
            const croppedImageFile = new File([blob], "client-photo.jpg", {
              type: "image/jpeg",
              lastModified: Date.now(),
            });

            // Create a URL for preview
            const previewUrl = URL.createObjectURL(blob);

            setFormData((prev) => ({
              ...prev,
              photo: croppedImageFile,
            }));
            setPreviewImage(previewUrl);
            setShowCropModal(false);
            toast.success("Photo cropped and uploaded successfully!");
          },
          "image/jpeg",
          0.9
        );
      };

      image.src = originalImage;
    } catch (error) {
      toast.error("Error cropping image: " + error.message);
    }
  };

  const handleCropMove = (e) => {
    if (e.buttons !== 1) return; // Only if left mouse button is pressed

    const rect = e.target.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    setCropData((prev) => ({
      ...prev,
      x: Math.max(0, Math.min(x - prev.width / 2, rect.width - prev.width)),
      y: Math.max(0, Math.min(y - prev.height / 2, rect.height - prev.height)),
    }));
  };

  const handleCropResize = (e, handle) => {
    e.preventDefault();
    e.stopPropagation();

    const startX = e.clientX;
    const startY = e.clientY;
    const startCropData = { ...cropData };

    const onMouseMove = (moveEvent) => {
      const dx = moveEvent.clientX - startX;
      const dy = moveEvent.clientY - startY;

      setCropData((prev) => {
        const newData = { ...prev };

        switch (handle) {
          case "right":
            newData.width = Math.max(50, startCropData.width + dx);
            break;
          case "bottom":
            newData.height = Math.max(50, startCropData.height + dy);
            break;
          case "bottom-right":
            newData.width = Math.max(50, startCropData.width + dx);
            newData.height = Math.max(50, startCropData.height + dy);
            break;
          default:
            break;
        }

        return newData;
      });
    };

    const onMouseUp = () => {
      document.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseup", onMouseUp);
    };

    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };

  const resetCrop = () => {
    setCropData({ x: 0, y: 0, width: 200, height: 200 });
  };

  const validateForm = () => {
    // Strict Gmail-only email validation
    const emailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;
    const phoneRegex = /^[0-9]{10}$/;

    if (!formData.name.trim()) {
      toast.error("Please enter client name");
      return false;
    }

    if (!emailRegex.test(formData.email)) {
      toast.error(
        "Please enter a valid Gmail address (e.g., example@gmail.com)."
      );
      return false;
    }

    if (!phoneRegex.test(formData.phone)) {
      toast.error("Please enter a valid 10-digit phone number.");
      return false;
    }

    if (formData.alternatePhone && !phoneRegex.test(formData.alternatePhone)) {
      toast.error("Alternate phone must be 10 digits.");
      return false;
    }

    if (
      formData.contactPersonPhone &&
      !phoneRegex.test(formData.contactPersonPhone)
    ) {
      toast.error("Contact person phone must be 10 digits.");
      return false;
    }

    if (!formData.photo) {
      toast.error("Please upload a client photo");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setIsSubmitting(true);

    const form = new FormData();
    for (const key in formData) {
      if (formData[key] !== null && formData[key] !== "") {
        form.append(key, formData[key]);
      }
    }

    try {
      const response = await axios.post(
        "https://bulding-constraction-employee-management.onrender.com/api/clients",
        form,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );

      if (response.data.success) {
        toast.success("Client added successfully!");
        setFormData({
          name: "",
          contactPerson: "",
          gender: "",
          email: "",
          phone: "",
          alternatePhone: "",
          address: "",
          permanentAddress: "",
          nationality: "",
          organizationName: "",
          contactPersonPhone: "",
          contactPersonAddress: "",
          startdate: "",
          photo: null,
        });
        setPreviewImage(null);
        navigate("/engineer-dashboard/clients");
      } else {
        toast.error("Failed to add client.");
      }
    } catch (error) {
      toast.error("Error: " + (error.response?.data?.message || error.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  const triggerCameraInput = () => {
    cameraInputRef.current.click();
  };

  const triggerAlbumInput = () => {
    albumInputRef.current.click();
  };

  return (
    <Container>
      {showCropModal && (
        <ImageCropModal>
          <CropContainer>
            <h4>Crop Your Photo</h4>
            <p>Drag to move and resize the crop area</p>

            <CropArea
              onMouseMove={handleCropMove}
              onMouseDown={(e) => e.preventDefault()}
            >
              {originalImage && (
                <div style={{ position: "relative", display: "inline-block" }}>
                  <img
                    src={originalImage}
                    alt="Crop preview"
                    ref={imageRef}
                    style={{ maxWidth: "100%", maxHeight: "300px" }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: `${cropData.x}px`,
                      top: `${cropData.y}px`,
                      width: `${cropData.width}px`,
                      height: `${cropData.height}px`,
                      border: "2px solid #667eea",
                      backgroundColor: "rgba(102, 126, 234, 0.3)",
                      cursor: "move",
                    }}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      const startX = e.clientX;
                      const startY = e.clientY;
                      const startCropX = cropData.x;
                      const startCropY = cropData.y;

                      const onMouseMove = (moveEvent) => {
                        const dx = moveEvent.clientX - startX;
                        const dy = moveEvent.clientY - startY;

                        setCropData((prev) => ({
                          ...prev,
                          x: Math.max(
                            0,
                            Math.min(
                              startCropX + dx,
                              imageRef.current.width - prev.width
                            )
                          ),
                          y: Math.max(
                            0,
                            Math.min(
                              startCropY + dy,
                              imageRef.current.height - prev.height
                            )
                          ),
                        }));
                      };

                      const onMouseUp = () => {
                        document.removeEventListener("mousemove", onMouseMove);
                        document.removeEventListener("mouseup", onMouseUp);
                      };

                      document.addEventListener("mousemove", onMouseMove);
                      document.addEventListener("mouseup", onMouseUp);
                    }}
                  >
                    {/* Resize handles */}
                    <div
                      style={{
                        position: "absolute",
                        right: "-5px",
                        bottom: "-5px",
                        width: "10px",
                        height: "10px",
                        backgroundColor: "#667eea",
                        cursor: "nwse-resize",
                      }}
                      onMouseDown={(e) => handleCropResize(e, "bottom-right")}
                    />
                  </div>
                </div>
              )}
            </CropArea>

            <ResetCropButton onClick={resetCrop}>
              <FaRedo /> Reset Crop
            </ResetCropButton>

            <PhotoGuidelines>
              <h6>
                <FaCamera /> Photo Guidelines
              </h6>
              <ul>
                <li>Face should be clearly visible</li>
                <li>Ensure good lighting</li>
                <li>Look directly at the camera</li>
                <li>No hats or sunglasses</li>
              </ul>
            </PhotoGuidelines>

            <CropActions>
              <CropButton onClick={() => setShowCropModal(false)}>
                <FaTimes /> Cancel
              </CropButton>
              <CropButton primary onClick={handleCropComplete}>
                <FaCropAlt /> Apply Crop
              </CropButton>
            </CropActions>
          </CropContainer>
        </ImageCropModal>
      )}

      <div className="row justify-content-center">
        <div className="col-12 col-lg-10">
          <Card>
            <CardHeader>
              <h2>
                <FaUserPlus /> Add New Client
              </h2>
            </CardHeader>
            <CardBody>
              <form onSubmit={handleSubmit} encType="multipart/form-data">
                <PhotoSection>
                  <PhotoPreviewContainer>
                    <PhotoPreview onClick={triggerAlbumInput}>
                      {previewImage ? (
                        <img src={previewImage} alt="Client Preview" />
                      ) : (
                        <div
                          style={{
                            width: "100%",
                            height: "100%",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backgroundColor: "#f0f2f5",
                            color: "#667eea",
                          }}
                        >
                          <FaUser className="default-icon" />
                        </div>
                      )}
                      <PhotoOverlay>
                        <FaCamera size={24} color="white" />
                      </PhotoOverlay>
                    </PhotoPreview>
                  </PhotoPreviewContainer>

                  <PhotoUploadOptions>
                    <PhotoUploadButton primary onClick={triggerCameraInput}>
                      <FaCamera /> Take Photo
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleCameraCapture}
                        ref={cameraInputRef}
                        capture="user"
                      />
                    </PhotoUploadButton>

                    <PhotoUploadButton onClick={triggerAlbumInput}>
                      <FaFolderOpen /> Choose from Album
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleAlbumSelect}
                        ref={albumInputRef}
                      />
                    </PhotoUploadButton>
                  </PhotoUploadOptions>

                  <PhotoGuidelines>
                    <h6>
                      <FaCamera /> Photo Guidelines
                    </h6>
                    <ul>
                      <li>Use a clear photo with face visible</li>
                      <li>Recent photos are preferred</li>
                      <li>Neutral background recommended</li>
                      <li>No filters or heavy editing</li>
                      <li>You can crop after selection</li>
                    </ul>
                  </PhotoGuidelines>
                </PhotoSection>

                <FormGrid>
                  <div>
                    <FormSectionTitle>
                      <FaIdCard /> Personal Details
                    </FormSectionTitle>

                    <FormGroup>
                      <label className="required-field">
                        <FaUser /> Full Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <label className="required-field">
                        <FaUser /> Gender
                      </label>
                      <select
                        className="form-control"
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                        required
                      >
                        <option value="">-- Select Gender --</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </FormGroup>

                    <FormGroup>
                      <label className="required-field">
                        <FaEnvelope /> Email
                      </label>
                      <input
                        type="email"
                        className="form-control"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        placeholder="example@gmail.com"
                      />
                    </FormGroup>

                    <FormGroup>
                      <label className="required-field">
                        <FaPhone /> Phone
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                        maxLength="10"
                        pattern="[0-9]{10}"
                        placeholder="10-digit number"
                      />
                    </FormGroup>

                    <FormGroup>
                      <label>
                        <FaPhone /> Alternate Phone
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="alternatePhone"
                        value={formData.alternatePhone}
                        onChange={handleChange}
                        maxLength="10"
                        pattern="[0-9]{10}"
                        placeholder="Optional"
                      />
                    </FormGroup>

                    <FormGroup>
                      <label className="required-field">
                        <FaGlobe /> Nationality
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="nationality"
                        value={formData.nationality}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <label className="required-field">
                        <FaCalendarAlt /> Start Date
                      </label>
                      <input
                        type="date"
                        className="form-control"
                        name="startdate"
                        value={formData.startdate}
                        onChange={handleChange}
                        min={new Date().toISOString().split("T")[0]}
                        required
                      />
                    </FormGroup>
                  </div>

                  <div>
                    <FormSectionTitle>
                      <FaMapMarkerAlt /> Address
                    </FormSectionTitle>

                    <FormGroup>
                      <label className="required-field">
                        <FaMapMarkerAlt /> Current Address
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <label className="required-field">
                        <FaMapMarkerAlt /> Permanent Address
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="permanentAddress"
                        value={formData.permanentAddress}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>

                    <FormSectionTitle>
                      <FaUser /> Contact Person
                    </FormSectionTitle>

                    <FormGroup>
                      <label className="required-field">
                        <FaUser /> Contact Person Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="contactPerson"
                        value={formData.contactPerson}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>

                    <FormGroup>
                      <label>
                        <FaPhone /> Contact Person Phone
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="contactPersonPhone"
                        value={formData.contactPersonPhone}
                        onChange={handleChange}
                        maxLength="10"
                        pattern="[0-9]{10}"
                        placeholder="Optional"
                      />
                    </FormGroup>

                    <FormGroup>
                      <label>
                        <FaMapMarkerAlt /> Contact Person Address
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="contactPersonAddress"
                        value={formData.contactPersonAddress}
                        onChange={handleChange}
                        placeholder="Optional"
                      />
                    </FormGroup>

                    <FormSectionTitle>
                      <FaBuilding /> Organization
                    </FormSectionTitle>

                    <FormGroup>
                      <label className="required-field">
                        <FaBuilding /> Organization Name
                      </label>
                      <input
                        type="text"
                        className="form-control"
                        name="organizationName"
                        value={formData.organizationName}
                        onChange={handleChange}
                        required
                      />
                    </FormGroup>
                  </div>
                </FormGrid>

                <ActionButtons>
                  <SecondaryButton to="/engineer-dashboard/clients">
                    <FaArrowLeft /> Back
                  </SecondaryButton>
                  <PrimaryButton type="submit" disabled={isSubmitting}>
                    <FaSave /> {isSubmitting ? "Saving..." : "Add Client"}
                  </PrimaryButton>
                </ActionButtons>
              </form>
            </CardBody>
          </Card>
        </div>
      </div>
    </Container>
  );
};

export default AddClient;
