switch ( new Date().getDate()) {
    case 0:
        Date = "01";
    break;
    case 1:
        Date = "02";
    break;
    case 2:
        Date = "03";
    break;
    case 3:
        Date = "04";
    break;    
    case 4:
        Date = "05";
    break;
    case 5:
        Date = "06";
    break;
    default:
        Date = "The date is somewhere between 07-31"
}

document.write(Date)
