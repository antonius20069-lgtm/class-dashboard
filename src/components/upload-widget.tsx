import { useRef, useState, useEffect } from "react";
import { UploadWidgetValue } from "@/types";
import { UploadCloud } from "lucide-react";
import { CLOUDINARY_CLOUD_NAME, CLOUDINARY_UPLOAD_PRESET } from "@/constants";

type UploadWidgetProps = {
    value?: UploadWidgetValue | null; // علامة ? تعني إنه اختياري
    onChange: (value: UploadWidgetValue | null) => void; // دالة تمرير البيانات
    disabled?: boolean; // قيمة منطقية (true/false)
};

const UploadWidget = ({ value = null, onChange, disabled = false }: UploadWidgetProps) => {
    const widgetRef = useRef<CloudinaryWidget | null>(null);
    const onChangeRef = useRef(onChange);
    const [preview, setpreview] = useState<UploadWidgetValue | null>(value);

    useEffect(() => {
        setpreview(value);
    }, [value]);

    useEffect(() => {
        onChangeRef.current = onChange;
    }, [onChange]);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const intializeWidget = () => {
            if (!window.cloudinary || widgetRef.current) return false;

            widgetRef.current = window.cloudinary.createUploadWidget(
                {
                    cloudName: CLOUDINARY_CLOUD_NAME,
                    uploadPreset: CLOUDINARY_UPLOAD_PRESET,
                    multiple: false,
                    folder: "upload",
                    maxFileSize: 2000000,
                },
                (error, result) => {
                    if (!error && result.event === "success") {
                        const payload: UploadWidgetValue = {
                            url: result.info.secure_url,
                            publicId: result.info.public_id,
                        };
                        setpreview(payload);
                        onChangeRef.current?.(payload);
                    }
                }
            );

            return true;
        };

        if (intializeWidget()) return;

        const intervalId = window.setInterval(() => {
            if (intializeWidget()) {
                window.clearInterval(intervalId);
            }
        }, 500);

        return () => window.clearInterval(intervalId);
    }, []);

    const openWidget = () => {
        if (!disabled) widgetRef.current?.open();
    };

    return (
        <div className="space-y-2">
            {preview ? (
                <div className="upload-preview">
                    <img src={preview.url} alt="preview" />
                </div>
            ) : (
                <div
                    className="upload-dropzone"
                    role="button"
                    tabIndex={0}
                    onClick={openWidget}
                    onKeyDown={(e) => {
                        if (e.key === "Enter") {
                            e.preventDefault();
                            openWidget();
                        }
                    }}
                >
                    <div className="upload-prompt">
                        <UploadCloud className="icon" />
                        <p>Click to Upload</p>
                    </div>
                </div>
            )}
        </div>
    );
};

export default UploadWidget;