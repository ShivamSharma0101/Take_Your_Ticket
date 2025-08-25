import React, { useState, useEffect } from 'react';
import { UserCircleIcon, EnvelopeIcon, PhoneIcon, IdentificationIcon, ShieldCheckIcon, PencilIcon, CheckIcon, XMarkIcon } from '@heroicons/react/24/outline';

const UserProfile = () => {
  const [userData, setUserData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    username: '',
    email: ''
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = () => {
    try {
      // Get user data from state or mock data (since localStorage isn't available)
      const userData = JSON.parse(localStorage.getItem('data'));
      console.log(userData);
      const mockUserData = {
        username: userData.username,
        email: userData.email,
        mobile: userData.mobile,
        userId: userData.userId,
        role: userData.role,
        isActive: userData.isActive
      };
      
      setUserData(mockUserData);
      setEditForm({
        username: mockUserData.username || '',
        email: mockUserData.email || ''
      });
      setLoading(false);
    } catch (error) {
      console.error('Error fetching user data:', error);
      setLoading(false);
    }
  };

  const handleEditToggle = () => {
    setIsEditing(!isEditing);
    if (isEditing) {
      // Reset form if cancelling
      setEditForm({
        username: userData?.username || '',
        email: userData?.email || ''
      });
    }
  };

  const handleInputChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleSaveProfile = () => {
    setUserData({
      ...userData,
      ...editForm
    });
    
    setIsEditing(false);
    // You can add success notification here
  };

  if (loading) {
    return (
      <section className="bg-transparent min-h-screen flex items-center justify-center pt-28 pb-44">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-400"></div>
      </section>
    );
  }

  if (!userData) {
    return (
      <section className="bg-transparent min-h-screen flex items-center justify-center pt-28 pb-44">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-purple-200 mb-4">No Profile Data Found</h2>
          <p className="text-purple-100">Please log in to view your profile.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-transparent min-h-screen flex items-center justify-center pt-28 pb-44">
      <div className="w-full max-w-4xl mx-auto bg-white/8 border border-purple-300/40 rounded-2xl shadow-lg px-8 py-8 backdrop-blur-md transition-all duration-300">
        
        {/* Header */}
        <div className="border-b border-purple-300/30 mb-6 pb-4">
          <h2 className="text-3xl font-bold font-serif text-purple-100 text-center">
            My Profile
          </h2>
          <p className="font-serif text-purple-200/80 text-center">Manage your account information</p>
        </div>

        {/* Profile Header Section */}
        <div className="bg-gradient-to-r from-purple-400/10 to-purple-600/10 border border-purple-300/20 rounded-2xl px-6 py-6 mb-6 backdrop-blur-md">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="bg-white/10 backdrop-blur-sm rounded-full p-3 border border-purple-300/30">
                <UserCircleIcon className="h-16 w-16 text-purple-200/90" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-purple-100/95">{userData.username}</h3>
                <div className="flex items-center space-x-2 mt-1">
                  <ShieldCheckIcon className="h-4 w-4 text-purple-200/80" />
                  <span className="text-purple-200/80 text-sm font-medium">{userData.role}</span>
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    userData.isActive === 'true' ? 'bg-green-400/15 text-green-100 border border-green-300/30' : 'bg-red-400/15 text-red-100 border border-red-300/30'
                  }`}>
                    {userData.isActive === 'true' ? 'Active' : 'Inactive'}
                  </span>
                </div>
              </div>
            </div>
            
            <button
              onClick={handleEditToggle}
              className="bg-white/10 hover:bg-purple-500/20 backdrop-blur-sm text-purple-100/90 px-4 py-2 rounded-full flex items-center space-x-2 transition-all duration-300 border border-purple-300/30"
            >
              {isEditing ? (
                <>
                  <XMarkIcon className="h-4 w-4" />
                  <span>Cancel</span>
                </>
              ) : (
                <>
                  <PencilIcon className="h-4 w-4" />
                  <span>Edit Profile</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Profile Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="bg-white/6 border border-purple-300/30 rounded-2xl p-6 backdrop-blur-md">
            <h4 className="text-lg font-semibold text-purple-100/90 mb-4 font-serif">Personal Information</h4>
            
            {/* Username */}
            <div className="mb-4">
              <label className="flex items-center space-x-2 text-sm font-medium text-purple-200/80 mb-2">
                <UserCircleIcon className="h-4 w-4" />
                <span>Full Name</span>
              </label>
              {isEditing ? (
                <input
                  type="text"
                  name="username"
                  value={editForm.username}
                  onChange={handleInputChange}
                  className="w-full rounded-full px-4 py-2 bg-white/85 text-gray-800 font-semibold border border-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-400/60 text-sm shadow-sm transition"
                  placeholder="Enter your full name"
                />
              ) : (
                <div className="bg-white/12 backdrop-blur-sm px-4 py-2 rounded-full text-purple-100/85 font-medium border border-purple-300/25">
                  {userData.username}
                </div>
              )}
            </div>

            {/* Email */}
            <div className="mb-4">
              <label className="flex items-center space-x-2 text-sm font-medium text-purple-200/80 mb-2">
                <EnvelopeIcon className="h-4 w-4" />
                <span>Email Address</span>
              </label>
              {isEditing ? (
                <input
                  type="email"
                  name="email"
                  value={editForm.email}
                  onChange={handleInputChange}
                  className="w-full rounded-full px-4 py-2 bg-white/85 text-gray-800 font-semibold border border-purple-300/50 focus:outline-none focus:ring-2 focus:ring-purple-400/60 text-sm shadow-sm transition"
                  placeholder="Enter your email"
                />
              ) : (
                <div className="bg-white/12 backdrop-blur-sm px-4 py-2 rounded-full text-purple-100/85 font-medium border border-purple-300/25">
                  {userData.email}
                </div>
              )}
            </div>

            {/* Mobile */}
            <div>
              <label className="flex items-center space-x-2 text-sm font-medium text-purple-200/80 mb-2">
                <PhoneIcon className="h-4 w-4" />
                <span>Mobile Number</span>
              </label>
              <div className="bg-white/12 backdrop-blur-sm px-4 py-2 rounded-full text-purple-100/85 font-medium border border-purple-300/25 relative">
                {userData.mobile}
                {isEditing && (
                  <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-xs text-purple-300/80 bg-purple-500/15 px-2 py-1 rounded-full border border-purple-400/30">
                    Cannot be changed
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Account Information */}
          <div className="bg-white/6 border border-purple-300/30 rounded-2xl p-6 backdrop-blur-md">
            <h4 className="text-lg font-semibold text-purple-100/90 mb-4 font-serif">Account Information</h4>
            
            {/* User ID */}
            <div className="mb-4">
              <label className="flex items-center space-x-2 text-sm font-medium text-purple-200/80 mb-2">
                <IdentificationIcon className="h-4 w-4" />
                <span>User ID</span>
              </label>
              <div className="bg-white/12 backdrop-blur-sm px-4 py-2 rounded-full text-purple-100/85 font-mono text-sm border border-purple-300/25">
                {userData.userId}
              </div>
            </div>

            {/* Role */}
            <div className="mb-4">
              <label className="flex items-center space-x-2 text-sm font-medium text-purple-200/80 mb-2">
                <ShieldCheckIcon className="h-4 w-4" />
                <span>Account Role</span>
              </label>
              <div className="bg-white/12 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-300/25">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-400/15 text-purple-100/80 border border-purple-300/30">
                  {userData.role}
                </span>
              </div>
            </div>

            {/* Account Status */}
            <div>
              <label className="text-sm font-medium text-purple-200/80 mb-2 block">Account Status</label>
              <div className="bg-white/12 backdrop-blur-sm px-4 py-2 rounded-full border border-purple-300/25">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  userData.isActive === 'true' 
                    ? 'bg-green-400/15 text-green-100/80 border border-green-300/30' 
                    : 'bg-red-400/15 text-red-100/80 border border-red-300/30'
                }`}>
                  {userData.isActive === 'true' ? '✓ Active' : '✗ Inactive'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Save Button */}
        {isEditing && (
          <div className="mt-6 flex justify-end space-x-4">
            <button
              onClick={handleEditToggle}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-purple-200/80 px-6 py-2 rounded-full border border-purple-300/30 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveProfile}
              className="bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white font-semibold py-2 px-8 rounded-full shadow-sm transition-all duration-300 flex items-center space-x-2"
            >
              <CheckIcon className="h-4 w-4" />
              <span>Save Changes</span>
            </button>
          </div>
        )}

        {/* Additional Info Card */}
        <div className="mt-6 bg-white/6 border border-purple-300/30 rounded-2xl p-6 backdrop-blur-md">
          <h4 className="text-lg font-semibold text-purple-100/90 mb-4 font-serif">Account Security</h4>
          <div className="flex items-center justify-between p-4 bg-white/8 rounded-2xl border border-purple-300/20">
            <div>
              <p className="font-medium text-purple-100/85">Password</p>
              <p className="text-sm text-purple-200/70">Last updated 30 days ago</p>
            </div>
            <button className="bg-gradient-to-r from-purple-400 to-purple-600 hover:from-purple-500 hover:to-purple-700 text-white font-semibold py-2 px-6 rounded-full shadow-sm transition-all duration-300">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UserProfile;