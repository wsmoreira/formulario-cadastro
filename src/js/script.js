const form = document.querySelector('#form');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    // Aqui você pode adicionar a lógica para processar o formulário

    const fields = [
        {
            id: 'name',
            label: 'Nome',
            validator: nameIsValid
        },
        {
            id: 'last-name',
            label: 'Sobrenome',
            validator: nameIsValid
        },
        {
            id: 'birth-date',
            label: 'Nascimento',
            validator: dateIsValid
        },
        {
            id: 'email',
            label: 'E-mail',
            validator: emailIsValid
        },
        {
            id: 'password',
            label: 'Senha',
            validator: passwordIsSecure
        },
        {
            id: 'confirm-password',
            label: 'Confirmação de Senha',
            validator: passwordIsMatch
        },
    ]

    const errorIcon = '<i class="fa-solid fa-circle-exclamation"></i>';

    fields.forEach(function (field) {
        const input = document.getElementById(field.id);
        const inputBox = input.closest('.input-box');
        const inputValue = input.value;

        const errorSpan = inputBox.querySelector('.error');
        errorSpan.innerHTML = '';

        inputBox.classList.remove('invalid')
        inputBox.classList.add('valid')

        const fieldValidator = field.validator(inputValue);

        if (!fieldValidator.isValid) {
            errorSpan.innerHTML = `${errorIcon} ${fieldValidator.errorMessage}`;
            inputBox.classList.add('invalid');
            inputBox.classList.remove('valid');
            return;
        }
    });

    const genders = document.getElementsByName('gender');
    const radioContainer = document.querySelector('.radio-container');
    const genderErrorSpan = radioContainer.querySelector('.error');

    const selectedGender = [...genders].find(input => input.checked);
    radioContainer.classList.add('invalid');
    radioContainer.classList.remove('valid');
    genderErrorSpan.innerHTML = `${errorIcon} Selecione um gênero.`;

    if (selectedGender) {
        radioContainer.classList.add('valid');
        radioContainer.classList.remove('invalid');
        genderErrorSpan.innerHTML = '';
    }
});


function isEmpty(value) {
    return value === '';
}

function nameIsValid(value) {
    const validator = {
        isValid: true,
        errorMessage: null
    };


    if (isEmpty(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O campo é obrigatório.';
        return validator;
    }

    const min = 3;

    if (value.length < min) {
        validator.isValid = false;
        validator.errorMessage = `O nome deve ter no mínimo ${min} caracteres.`;
        return validator;
    }
    const regex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;

    if (!regex.test(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O nome contém caracteres inválidos.';
        return validator;
    }

    return validator;
}

function dateIsValid(value) {
    const validator = {
        isValid: true,
        errorMessage: null
    }

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O campo de nascimento é obrigatório.';
        return validator;
    }

    const year = new Date(value).getFullYear();

    if (year < 1900 || year > new Date().getFullYear()) {
        validator.isValid = false;
        validator.errorMessage = 'Ano de nascimento inválido.';
        return validator;
    }
    return validator;
}

function emailIsValid(value) {
    const validator = {
        isValid: true,
        errorMessage: null
    }

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O campo de e-mail é obrigatório.';
        return validator;
    }

    const regex = new RegExp("[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$");

    if (!regex.test(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O e-mail digitado é inválido.';
        return validator;
    }

    return validator;
}

function passwordIsSecure(value) {
    const validator = {
        isValid: true,
        errorMessage: null
    }

    if (isEmpty(value)) {
        validator.isValid = false;
        validator.errorMessage = 'O campo de senha é obrigatório.';
        return validator;
    }

    const regex = new RegExp("^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d)(?=.*[@$!%*?&])[A-Za-z\\d@$!%*?&]{8,}$");

    if (!regex.test(value)) {
        validator.isValid = false;
        validator.errorMessage = 'A senha deve conter pelo menos 8 caracteres, incluindo letras maiúsculas, minúsculas, números e caracteres especiais.';
        return validator;
    }

    return validator;
}

function passwordIsMatch(value) {
    const validator = {
        isValid: true,
        errorMessage: null
    }

    const passwordValue = document.getElementById('password').value;

    if (value === '' || passwordValue !== value) {
        validator.isValid = false;
        validator.errorMessage = 'As senhas não coincidem.';
        return validator;
    }

    return validator;
}

// Lógica adicional de validação de data pode ser adicionada aqui

const passwordIcons = document.querySelectorAll('.password-icon');

passwordIcons.forEach(icon => {
    icon.addEventListener('click', function () {
        const input = this.parentElement.querySelector('.form-control');
        input.type = input.type === 'password' ? 'text' : 'password';

        // Alterna entre eye e eye-slash
        this.classList.toggle('fa-eye');
        this.classList.toggle('fa-eye-slash');
    })
});