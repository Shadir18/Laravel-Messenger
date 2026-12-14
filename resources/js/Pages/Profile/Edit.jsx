import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

function Edit({ auth, mustVerifyEmail, status }) {
    return (
        <>
        <Head title="Profile" />

        <div className="py-12">
        </div>
        </>
    );
}

Edit.layout = (page) => {
    return (
        <AuthenticatedLayout 
            user = {page.props.auth.user}
            children={page}>
        </AuthenticatedLayout>
    );
}

export default Edit;