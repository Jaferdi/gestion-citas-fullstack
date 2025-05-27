import React, { useRef, useState } from 'react';
import { FileUpload, FileUploadHeaderTemplateOptions, FileUploadSelectEvent, FileUploadUploadEvent, ItemTemplateOptions } from 'primereact/fileupload';
import { Toast } from 'primereact/toast';
import { ProgressBar } from 'primereact/progressbar';
import { Tag } from 'primereact/tag';
import CustomButton from '../Button/Button';

interface DragDropFileUploadProps {
  onFilesSelected: (files: File[]) => void;
  maxFileSize?: number;
  multiple?: boolean;
  accept?: string;
}

const DragDropFileUpload: React.FC<DragDropFileUploadProps> = ({
  onFilesSelected,
  maxFileSize = 1000000,
  multiple = true,
  accept = 'image/*,application/pdf'
}) => {
  const toast = useRef<Toast>(null);
  const fileUploadRef = useRef<FileUpload>(null);
  const [totalSize, setTotalSize] = useState(0);
  const onTemplateSelect = (e: FileUploadSelectEvent) => {
    let _totalSize = totalSize;
    for (let i = 0; i < e.files.length; i++) {
      _totalSize += e.files[i].size || 0;
    }
    setTotalSize(_totalSize);
    
    // Pass the selected files immediately to parent component
    onFilesSelected(e.files);
  };
  const onTemplateUpload = (e: FileUploadUploadEvent) => {
    let _totalSize = 0;
    e.files.forEach((file) => (_totalSize += file.size || 0));
    setTotalSize(_totalSize);
    
    // This is redundant now as we're already calling onFilesSelected in onTemplateSelect
    // but keeping it for safety in case upload button is used
    onFilesSelected(e.files);

    toast.current?.show({
      severity: 'success',
      summary: 'Upload Successful',
      detail: 'Your files have been selected'
    });
    
    console.log('Files uploaded via upload button:', e.files.length);
  };
  const onTemplateRemove = (file: File, callback: Function) => {
    setTotalSize(totalSize - file.size);
    
    // Get current list of files from the fileUploadRef
    const currentFiles = fileUploadRef.current?.getFiles() || [];
    const updatedFiles = currentFiles.filter((f: File) => f !== file);
    
    // Update parent component
    onFilesSelected(updatedFiles);
    console.log('File removed, remaining files:', updatedFiles.length);
    
    callback();
  };
  const onTemplateClear = () => {
    setTotalSize(0);
    onFilesSelected([]);
    console.log('Files cleared');
  };

  const headerTemplate = (options: FileUploadHeaderTemplateOptions) => {
    const { className, chooseButton, uploadButton, cancelButton } = options;
    const value = (totalSize / maxFileSize) * 100;
    const formattedSize = fileUploadRef.current?.formatSize(totalSize) || '0 B';

    return (
      <div className={className} style={{ display: 'flex', alignItems: 'center' }}>
        {chooseButton}
        {uploadButton}
        {cancelButton}
        <div className="flex align-items-center gap-2 ml-auto">
          <span>{formattedSize} / {fileUploadRef.current?.formatSize(maxFileSize)}</span>
          <ProgressBar value={value} showValue={false} style={{ width: '10rem', height: '12px' }} />
        </div>
      </div>
    );
  };

const itemTemplate = (inFile: object, props: ItemTemplateOptions) => {
    const file = inFile as File & { objectURL?: string };
    return (
        <div className="flex items-center justify-between p-3 w-full">
            <div className="flex items-center gap-3" style={{ width: '60%' }}>    
                <img 
                    alt={file.name} 
                    role="presentation" 
                    src={file.objectURL || URL.createObjectURL(file)} 
                    width={100} 
                    className="object-contain"
                />
                <div className="flex flex-col gap-1" style={{ minWidth: 0 }}>
                    <div className="overflow-hidden">
                        <span className="font-bold truncate block">{file.name}</span>
                    </div>
                    <span className="text-sm text-gray-600">{new Date().toLocaleDateString()}</span>
                </div>
            </div>
            <div className="flex items-center gap-3">
                <Tag value={props.formatSize} severity="info" className="px-3 py-2" />
                <CustomButton
                    type="button"
                    icon="pi pi-times"
                    className="p-button-rounded p-button-outlined p-button-danger"
                    onClick={() => onTemplateRemove(file, props.onRemove)}
                />
            </div>
        </div>
    );
};

const emptyTemplate = () => (
    <div className="flex justify-content-center flex-column p-5">
        <i className="pi pi-image text-5xl mb-5" />
        <span className="text-lg text-gray-600 mt-3">Drag and Drop Image Here</span>
    </div>
);

  const chooseOptions = { icon: 'pi pi-images', iconOnly: true, className: 'p-button-rounded p-button-outlined' };
  const uploadOptions = { icon: 'pi pi-cloud-upload', iconOnly: true, className: 'p-button-success p-button-rounded p-button-outlined' };
  const cancelOptions = { icon: 'pi pi-times', iconOnly: true, className: 'p-button-danger p-button-rounded p-button-outlined' };
  return (
    <div>
      <Toast ref={toast} />
      <FileUpload
        ref={fileUploadRef}
        name="files"
        multiple={multiple}
        accept={accept}
        maxFileSize={maxFileSize}
        customUpload={true}
        onSelect={onTemplateSelect}
        onUpload={onTemplateUpload}
        onClear={onTemplateClear}
        headerTemplate={headerTemplate}
        itemTemplate={itemTemplate}
        emptyTemplate={emptyTemplate}
        chooseOptions={chooseOptions}
        uploadOptions={uploadOptions}
        cancelOptions={cancelOptions}
        auto={false}
      />
    </div>
  );
};

export default DragDropFileUpload;
