import { IsInt, IsNotEmpty, IsOptional, IsString, Length, Max, Min, IsArray } from 'class-validator';

export class CreateCvDto {
    @IsString() @IsNotEmpty()
    name!: string;

    @IsString() @IsNotEmpty()
    firstname!: string;

    @IsInt() @Min(15) @Max(100)
    age!: number;

    @IsString() @Length(8, 8)
    cin!: string;

    @IsString() @IsNotEmpty()
    job!: string;

    @IsOptional() @IsString()
    path?: string;

    @IsOptional() @IsArray() @IsInt({ each: true })
    skillIds?: number[];
}
