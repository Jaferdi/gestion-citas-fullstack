export const constraints = {
    name: {
        presence: { presence:true, message: '^Name is required' },
        length: {
            minimum: 2, 
            maximum: 50, 
            message: 'must be between 2 and 50 characters'
        },
        format: {
            pattern: '^[a-zA-Z0-9 ]+$',
            message: 'can only contain letters, numbers, and spaces'
        }
    },
    firstname: {
        presence: { presence:true, message: '^Firstname is required' },
        length: {
            minimum: 2, 
            maximum: 50, 
            message: 'must be between 2 and 50 characters'
        },
        format: {
            pattern: '^([A-Z][a-z]*)([\\s\\\'-][A-Z][a-z]*)*',
            message: 'can only contain letters, numbers, and spaces'
        }
    },
    lastname: {
        presence: { presence:true, message: '^Lastname is required' },
        length: {
            minimum: 2, 
            maximum: 50, 
            message: 'must be between 2 and 50 characters'
        },
        format: {
            pattern: '^([A-Z][a-z]*)([\\s\\\'-][A-Z][a-z]*)*',
            message: 'can only contain letters, numbers, and spaces'
        }
    },
    title : {
        presence: { presence:true, message: '^Title is required' },
        length: {
            minimum: 2, 
            maximum: 50, 
            message: 'must be between 2 and 50 characters'
        },
        format: {
            pattern: '^[a-zA-Z0-9 ]+$',
            message: 'can only contain letters, numbers, and spaces'
        }
    },

    cost : {
        presence: { presence:true, message: '^Cost is required' },
        numericality: {
            greaterThan: 0,
            message: 'must be a positive number'
        },
        format : {
            pattern: '^[0-9]+$',
            message: 'can only contain digits'
        }
    },
    email: {
        presence: { presence:true, message: '^Email is required' },
        length: {
            minimum: 5, 
            maximum: 100, 
            message: 'must be between 5 and 100 characters'
        },
        format : {
            pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$',
            message: 'must be a valid email address'
        }
    },
    password: {
        presence: { presence:true, message: '^Password is required' },
        length: {
            minimum: 8, 
            maximum: 20, 
            message: 'must be between 8 and 20 characters'
        },
        format : {
            pattern: '^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)[a-zA-Z\\d!@#$%^&*()-+=]{8,}$',
            message: 'must contain at least one uppercase letter, one lowercase letter, and one number'
        }
    },
    phoneNumber: {
        presence: { presence:true, message: '^Phone is required' },
        length: {
            minimum: 7, 
            maximum: 15, 
            message: 'must be between 7 and 15 digits'
        },
        format : {
            pattern: '^[\\+]?[(]?[0-9]{3}[)]?[-\\s\\.]{0,1}[0-9]{3}[-\\s\\.]{0,1}[0-9]{4,6}$',
            message: 'must be a valid phone number format'
        }
    },
    dni: {
        presence: { presence:true, message: '^DNI is required'},
        length: {
            minimum: 7, 
            maximum: 9, 
            message: 'must be between 7 and 9 characters'
        },
        format: {
            pattern: '^\\d{7,8}([A-Z])?$',
            message: 'must be 7-8 digits optionally followed by a letter'
        }
    },

    address: {
        presence: { presence:true, message: '^Address is required'},
        length: {
            minimum: 5, 
            maximum: 100, 
            message: 'must be between 5 and 100 characters'
        },
        format : {
            pattern: '^[a-zA-Z0-9 ]+$',
            message: 'can only contain letters, numbers, and spaces'
        }
    },
    description : {
        presence: { presence:true, message: '^Description is required' },
        length: {
            minimum: 5, 
            maximum: 1000, 
            message: ' must be between 5 and 1000 characters'
        },
        format : {
            pattern: '^[a-zA-Z0-9 ]+$',
            message: 'can only contain letters, numbers, and spaces'
        }
    },
    postalCode: {
        presence: { presence:true, message: '^Postal code is required' },
        numericality: {
            greaterThan: 0,
            message: 'must be a positive number'
        },
        format : {
            pattern: '^[0-9]+$',
            message: 'can only contain digits'
        }
    },
    autonomous_community: {
        presence: { presence:true, message: '^Autonomous community is required' },
        length: {
            minimum: 2, 
            maximum: 50, 
            message: 'must be between 2 and 50 characters'
        },
        format : {
            pattern: '^[a-zA-Z0-9 ]+$',
            message: 'can only contain letters, numbers, and spaces'
        }
    },

    floor: {
        presence: { presence:true, message: '^Floor is required' },
        length: {
            minimum: 2, 
            maximum: 50, 
            message: 'must be between 2 and 50 characters'
        },
        format : {
            pattern: '^[a-zA-Z0-9 ]+$',
            message: ' can only contain letters, numbers, and spaces'
        }
    },
    position : {
        presence: { presence:true, message: '^Position is required' },
        length: {
            minimum: 2, 
            maximum: 50, 
            message: 'must be between 2 and 50 characters'
        },
        format : {
            pattern: '^[a-zA-Z0-9 ]+$',
            message: 'can only contain letters, numbers, and spaces'
        }
    }
};