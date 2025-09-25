import React, { useState, useRef, useMemo } from 'react'
import { Header } from '../../common/Header'
import Footer from '../../common/Footer'
import Sidebar from '../../common/SideBar'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { apiUrl, token, fileUrl } from '../../common/http'
import { toast } from 'react-toastify'
import JoditEditor from 'jodit-react';

const Edit = ({placeholder}) => {

    const editor = useRef(null);
    const [content, setContent] = useState('');
    const [project, setProject] = useState([]);
    const [isDisable, setIsDisable] = useState(false);
    const [imageId, setImageId] = useState(null);

    const config = useMemo((placeholder) => ({
            readonly: false, 
            placeholder: placeholder || 'Content'
        }),[]
    );

    const params = useParams();
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: async () => {
            const res = await fetch(apiUrl+'projects/'+params.id,{
                'method' : 'GET',
                'headers' : {
                    'Content-type' : 'application/json',
                    'Accept': 'application/json',
                    'Authorization' : `Bearer ${token()}`
                }
            });
            const result = await res.json();
            console.log(result)
            setProject(result.data)
            setContent(result.data.content)
            return {
                title: result.data.title,
                slug: result.data.slug,
                short_desc: result.data.short_desc,
                status: result.data.status,
                construction_type: result.data.construction_type,
                location: result.data.location,
                sector: result.data.sector,
            }
        }
    });

    const navigate = useNavigate();

    const onSubmit = async (data) => {
        const newData = { ...data, "content": content, "imageId": imageId}
        console.log("newData to submit:", newData);
        const res = await fetch(apiUrl+'projects/'+params.id,{
            'method' : 'PUT',
            'headers' : {
                'Content-type' : 'application/json',
                'Accept': 'application/json',
                'Authorization' : `Bearer ${token()}`
            },
            body: JSON.stringify(newData)
        });
        const result = await res.json();

        if(result.status == true) {
            toast.success(result.message);
            navigate('/admin/projects');
        } else {
            toast.error(result.message);
        }
        console.log(result);
    }

    const handleFile = async (e) => {
        const formData = new FormData();
        const file = e.target.files[0];
        formData.append("image", file);
        setIsDisable(true);

        await fetch(apiUrl+'temp-images',{
            'method' : 'POST',
            'headers' : {
                'Accept': 'application/json',
                'Authorization' : `Bearer ${token()}`
            },
            body: formData
        })
        .then(response => response.json())
        .then(result => {
            setIsDisable(false);
            if(result.status == false){
                toast.error(result.errors.image[0])
            } else{
                setImageId(result.data.id)
            }
        })
    }

  return (
    <>
        <Header />
            <main>
                <div className='container my-5'>
                    <div className='row'>
                        <div className='col-md-3'>
                            <Sidebar />
                        </div>
                        <div className='col-md-9 dashboard'>
                            <div className='card shadow border-0'>
                                <div className='card-body p-4'>

                                    <div className='d-flex justify-content-between'>
                                        <h4 className='h5'>Project / Edit</h4>
                                        <Link to="/admin/projects" className='btn btn-primary'>Back</Link>
                                    </div>
                                    <hr />

                                    <form onSubmit={handleSubmit(onSubmit)}>
                                        <div className='mb-3'>
                                            <label htmlFor="" className='form-label'>Title</label>
                                            <input 
                                            placeholder='Title'
                                            {
                                                ...register('title', {
                                                    required : "The title field is required"
                                                })
                                            }
                                            type="text" 
                                            className={`form-control ${errors.title && 'is-invalid'}`}
                                            />
                                            {
                                                errors.title && <p className='invalid-feedback'>{errors.title?.message}</p>
                                            }
                                        </div>

                                        <div className='mb-3'>
                                            <label htmlFor="" className='form-label'>Slug</label>
                                            <input type="text"
                                            placeholder='Slug'
                                            {
                                                ...register('slug', {
                                                    required : "The slug field is required"
                                                })
                                            }
                                            className={`form-control ${errors.slug && 'is-invalid'}`} />
                                            {
                                                errors.slug && <p className='invalid-feedback'>{errors.slug?.message}</p>
                                            }
                                        </div>

                                        <div className='row'>
                                            <div className='col-md-6'>
                                                <div className='mb-3'>
                                                    <label htmlFor="" className='form-label'>Location</label>
                                                    <input type="text"
                                                    placeholder='Location'
                                                    {
                                                        ...register('location')
                                                    }
                                                    className={`form-control`} />
                                                </div>
                                            </div>
                                            <div className='col-md-6'>
                                                <div className='mb-3'>
                                                    <label htmlFor="" className='form-label'>Construction Type</label>
                                                    <select class='form-control'
                                                        {
                                                            ...register('construction_type')
                                                        }
                                                    >
                                                        <option value="">Construction Type</option>
                                                        <option value="Residential Construction">Residential Construction</option>
                                                        <option value="Commercial Construction">Commercial Construction</option>
                                                        <option value="Industrial Construction">Industrial Construction</option>
                                                        <option value="Infrastructure Construction">Infrastructure Construction</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='row'>
                                            
                                            <div className='col-md-6'>
                                                <div className='mb-3'>
                                                    <label htmlFor="" className='form-label'>Sector</label>
                                                    <select class='form-control'
                                                        {
                                                            ...register('sector')
                                                        }
                                                    >
                                                        <option value="">Sector</option>
                                                        <option value="Health">Health</option>
                                                        <option value="Education">Education</option>
                                                        <option value="Corporate">Corporate</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div className='col-md-6'>
                                                <div className='mb-3'>
                                                    <label htmlFor="" className='form-label'>Status</label>
                                                    <select className='form-control'
                                                    {
                                                        ...register('status')
                                                    }>
                                                        <option value="1">Active</option>
                                                        <option value="0">Block</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>

                                        <div className='mb-3'>
                                            <label htmlFor="" className='form-label'>Short Description</label>
                                            <textarea 
                                            placeholder='Short Description'
                                            {
                                                ...register('short_desc')
                                            }
                                            className='form-control' rows={4}></textarea>
                                        </div>

                                        <div className='mb-3'>
                                            <label htmlFor="" className='form-label'>Content</label>
                                            <JoditEditor
                                                ref={editor}
                                                value={content}
                                                config={config}
                                                tabIndex={1} 
                                                onBlur={newContent => setContent(newContent)} 
                                                onChange={newContent => {}}
                                            />
                                        </div>

                                        <div className='mb-3'>
                                            <label htmlFor="" className='form-label'>Image</label>
                                            <br />
                                            <input onChange={handleFile} type="file" />
                                        </div>


                                        <div className='pb-3'>
                                            {
                                                project.image && <img src={fileUrl+'uploads/projects/small/'+project.image} alt="" />
                                            }
                                        </div>

                                        <button disabled={isDisable} className='btn btn-primary'>Update</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        <Footer />
    </>
  )
}

export default Edit